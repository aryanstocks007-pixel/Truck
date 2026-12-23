import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { build } from 'vite';

const ROOT_DIR = process.cwd();
const OUT_FILE = path.join(ROOT_DIR, 'srss-truck-and-trailer.html');
const TMP_BUILD_DIR = path.join(os.tmpdir(), `srss-single-build-${Date.now()}`);
const TMP_IMG_DIR = path.join(os.tmpdir(), `srss-single-img-${Date.now()}`);
const IMAGES_DIR = path.join(ROOT_DIR, 'src/assets/images');
const FAVICON_PATH = path.join(ROOT_DIR, 'public/favicon.svg');

function toCompressedDataUri(imgPath) {
  const fallback = () => {
    const raw = fs.readFileSync(imgPath);
    return `data:image/jpeg;base64,${raw.toString('base64')}`;
  };

  try {
    fs.mkdirSync(TMP_IMG_DIR, { recursive: true });
    const outPath = path.join(TMP_IMG_DIR, path.basename(imgPath));
    execFileSync(
      'convert',
      [imgPath, '-strip', '-resize', '1200x1200>', '-interlace', 'Plane', '-quality', '76', outPath],
      { stdio: 'ignore' }
    );
    const optimized = fs.readFileSync(outPath);
    return `data:image/jpeg;base64,${optimized.toString('base64')}`;
  } catch {
    return fallback();
  }
}

function escapeScriptClose(code) {
  return code.replace(/<\/script>/gi, '<\\/script>');
}

function escapeStyleClose(css) {
  return css.replace(/<\/style>/gi, '<\\/style>');
}

async function main() {
  console.log('Building standalone single-file HTML for SRSS Truck and Trailer INC...');

  const imageMap = {};
  if (fs.existsSync(IMAGES_DIR)) {
    for (const file of fs.readdirSync(IMAGES_DIR)) {
      if (!/\.(jpg|jpeg|png|webp)$/i.test(file)) continue;
      const fullPath = path.join(IMAGES_DIR, file);
      const urlKey = `/src/assets/images/${file}`;
      imageMap[urlKey] = toCompressedDataUri(fullPath);
    }
  }

  let faviconUri = '/favicon.svg';
  if (fs.existsSync(FAVICON_PATH)) {
    const svg = fs.readFileSync(FAVICON_PATH);
    faviconUri = `data:image/svg+xml;base64,${svg.toString('base64')}`;
  }

  await build({
    configFile: false,
    root: ROOT_DIR,
    base: './',
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        '@': ROOT_DIR,
      },
    },
    build: {
      outDir: TMP_BUILD_DIR,
      emptyOutDir: true,
      copyPublicDir: false,
      cssCodeSplit: false,
      assetsInlineLimit: 0,
      rollupOptions: {
        output: {
          codeSplitting: false,
        },
      },
    },
  });

  const assetsDir = path.join(TMP_BUILD_DIR, 'assets');
  const assetFiles = fs.existsSync(assetsDir) ? fs.readdirSync(assetsDir) : [];
  const jsFiles = assetFiles.filter((f) => f.endsWith('.js'));
  const cssFiles = assetFiles.filter((f) => f.endsWith('.css'));

  if (jsFiles.length !== 1) {
    throw new Error(`Expected 1 JS bundle for single-file output, found ${jsFiles.length}: ${jsFiles.join(', ')}`);
  }

  let jsBundle = fs.readFileSync(path.join(assetsDir, jsFiles[0]), 'utf-8');
  let cssBundle = cssFiles.map((f) => fs.readFileSync(path.join(assetsDir, f), 'utf-8')).join('\n');

  // Deduplicate embedded images via a single lookup dictionary so each image is stored once
  const imgKeys = Object.keys(imageMap);
  const shortMap = {};
  imgKeys.forEach((key, idx) => {
    const shortKey = `i${idx}`;
    shortMap[shortKey] = imageMap[key];
    jsBundle = jsBundle.split(`"${key}"`).join(`__SRSS_IMG__.${shortKey}`);
    jsBundle = jsBundle.split(`'${key}'`).join(`__SRSS_IMG__.${shortKey}`);
    jsBundle = jsBundle.split(`\`${key}\``).join(`__SRSS_IMG__.${shortKey}`);
    cssBundle = cssBundle.split(key).join(imageMap[key]);
  });

  const imgDictionaryScript = `const __SRSS_IMG__=${JSON.stringify(shortMap)};\n`;
  jsBundle = imgDictionaryScript + jsBundle;

  const baseHtml = fs.readFileSync(path.join(TMP_BUILD_DIR, 'index.html'), 'utf-8');
  const siteUrl = (process.env.APP_URL || process.env.URL || 'https://srss-truck-and-trailer.netlify.app').replace(/\/+$/, '');
  const heroOgUrl = `${siteUrl}/src/assets/images/hero_roadside_semi_1796963876334.jpg`;

  const jsonLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'AutoRepair',
        name: 'SRSS Truck and Trailer INC',
        description:
          '24/7 emergency mobile heavy-duty truck and trailer repair, tyre puncture repair, roadside assistance, and scheduled on-site maintenance at 156 Mill St S, Brampton, Ontario.',
        telephone: ['+1 438-225-4321', '+1 742-688-1287'],
        hasMap: 'https://www.google.com/maps/search/?api=1&query=156+Mill+St+S,+Brampton,+ON,+Canada',
        address: {
          '@type': 'PostalAddress',
          streetAddress: '156 Mill St S',
          addressLocality: 'Brampton',
          addressRegion: 'ON',
          addressCountry: 'CA',
        },
        areaServed: [
          { '@type': 'City', name: 'Brampton' },
          { '@type': 'City', name: 'Mississauga' },
          { '@type': 'City', name: 'Toronto' },
          { '@type': 'City', name: 'Vaughan' },
          { '@type': 'City', name: 'Milton' },
          { '@type': 'City', name: 'Caledon' },
        ],
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
            opens: '00:00',
            closes: '23:59',
          },
        ],
      },
    ],
  }).replace(/</g, '\\u003c');

  // Remove external script/stylesheet/manifest tags generated by Vite and inline everything cleanly
  const html = baseHtml
    .replace(/<script\s+type="module"[^>]*src="[^"]+"[^>]*><\/script>\s*/gi, '')
    .replace(/<link\s+rel="modulepreload"[^>]*>\s*/gi, '')
    .replace(/<link\s+rel="stylesheet"[^>]*href="\.\/assets\/[^"]+"[^>]*>\s*/gi, '')
    .replace(/<link\s+rel="manifest"[^>]*>\s*/gi, '')
    .replace(/href="\/favicon\.svg"/g, `href="${faviconUri}"`)
    .replace(
      /<meta\s+property="og:image"\s+content="[^"]*"\s*\/>/,
      () => `<meta property="og:image" content="${heroOgUrl}" />`
    )
    .replace(
      /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/>/,
      () => `<meta name="twitter:image" content="${heroOgUrl}" />`
    )
    .replace(
      '</head>',
      () => `    <script type="application/ld+json">${jsonLd}</script>\n    <style>\n${escapeStyleClose(cssBundle)}\n    </style>\n  </head>`
    )
    .replace(
      '</body>',
      () => `    <script type="module">\n${escapeScriptClose(jsBundle)}\n    </script>\n  </body>`
    );

  fs.writeFileSync(OUT_FILE, html, 'utf-8');

  fs.rmSync(TMP_BUILD_DIR, { recursive: true, force: true });
  fs.rmSync(TMP_IMG_DIR, { recursive: true, force: true });

  const sizeMb = (fs.statSync(OUT_FILE).size / (1024 * 1024)).toFixed(2);
  console.log(`Created ${path.basename(OUT_FILE)} (${sizeMb} MB) with ${imgKeys.length} deduplicated embedded images.`);
}

main().catch((err) => {
  console.error('Failed to build single-file HTML:', err);
  process.exit(1);
});
