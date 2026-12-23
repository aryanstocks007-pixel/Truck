# Netlify & Google Search Console Launch Guide — SRSS Truck and Trailer INC

## 1. Publish From GitHub to Netlify
1. Push this repository to GitHub.
2. In Netlify, choose **Add new site > Import an existing project** and connect your GitHub repository.
3. Confirm the detected build settings (already configured in `netlify.toml`):
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
   - **Functions directory**: `netlify/functions`
4. Click **Deploy site**. During the build, Netlify automatically supplies `URL` (your `.netlify.app` address), so all 32 prerendered pages, canonical links, `sitemap.xml`, and `robots.txt` automatically match your live domain.

## 2. Environment Variables (Site Configuration > Environment Variables)
- `VITE_GOOGLE_MAPS_API_KEY`: Browser key for the `156 Mill St S, Brampton, ON` location map.
- `GEMINI_API_KEY`: Server-side key for the Pre-Dispatch Diagnostics tools (never prefixed with `VITE_`).
- `ADMIN_PASSCODE`: Server-side passcode for the `/dispatch/` portal (enquiries and customer review moderation).
- `VITE_GOOGLE_SITE_VERIFICATION`: Optional HTML-tag token from Google Search Console (automatically injected into every prerendered page on rebuild).
- `VITE_GA_MEASUREMENT_ID`: Optional Google Analytics 4 ID (`G-XXXXXXXXXX`).
- `APP_URL`: Optional override once you connect a custom domain (redeploy after setting it so `sitemap.xml`, `robots.txt`, and canonicals switch to the custom domain).

## 3. Submit to Google Search Console
1. Open [Google Search Console](https://search.google.com/search-console) and add your live `.netlify.app` (or custom) URL prefix property.
2. Choose **HTML tag** verification, copy the `content="..."` token into `VITE_GOOGLE_SITE_VERIFICATION` in Netlify, and trigger a redeploy.
3. Click **Verify** in Search Console.
4. Go to **Sitemaps** and submit `sitemap.xml`.
5. Use **URL Inspection** to request indexing for `/` and `/emergency-truck-repair-brampton/`.

## 4. Competing for Google's Top 2–3 Local Map-Pack Spots
Technical SEO, prerendered HTML, fast mobile loading, and clean structured data prepare the website to crawl and rank strongly. To push into the top 2–3 local results for Brampton and the GTA:
- Claim and verify your **Google Business Profile** at `156 Mill St S, Brampton, Ontario, Canada` with consistent name (`SRSS Truck and Trailer INC`), phone numbers (`+1 438-225-4321`, `+1 742-688-1287`), and 24/7 hours.
- Upload real field photos (service truck, tools, roadside repairs) regularly.
- Ask real customers to leave reviews directly on your Google Business Profile.
- Keep your business name, address, and phone numbers identical across Ontario directories (YellowPages.ca, Yelp Canada, Canada411, local trucking directories).
- When ready, connect a short local custom domain (for example, `.ca` or `.com`) in Netlify and set `APP_URL` to match.
