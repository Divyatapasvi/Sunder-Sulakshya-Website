# Upload to GitHub and host on Vercel

## 1. Upload the project

The existing Git remote is `https://github.com/Divyatapasvi/Sunder-Sulakshya-Website.git`.

For a fresh repository, extract `.local/sunder-sulakshya-github-upload.zip` and upload its **contents** to the repository root. `index.html` and `vercel.json` must appear at that root. Include the dotfiles `.gitignore`, `.vercelignore` and `.gitattributes`. Do not upload the ZIP itself as the website.

For the existing repository, Git or GitHub Desktop is preferable because this working directory already contains intended renames and deletions. Review all changes, then commit and push them to the intended deployment branch. These steps were not executed for you. The current working tree includes pre-existing user changes as well as the website updates, so review the full diff before committing.

Uploading new files using GitHub's web interface does **not** remove obsolete files already in the repository. If using that route, also review and remove the obsolete `Classes & Pravachan/` and `Social Media/` page folders after their lowercase replacements are uploaded. Review other files already deleted in the local working tree rather than automatically restoring them from GitHub. Vercel's old-URL redirects remain in `vercel.json`.

Do not manually upload `.git/`, `.local/`, `.env` files, credentials, dependency folders, audit reports or old ZIPs. The prepared upload ZIP excludes these items. Keep your original repository's PDF path because the reader references it through jsDelivr.

## 2. Configure Vercel

Import the GitHub repository, or use its existing Vercel project:

| Setting | Value |
|---|---|
| Framework Preset | Other |
| Root Directory | Repository root; no subfolder |
| Build Command | Empty / no build |
| Output Directory | `.` (repository root) |
| Install Command | No installation needed; no package.json is present |
| Production branch | The branch containing the reviewed website files |

Do not set `dist`, `build`, `assets`, or either subpage as the output/root directory. The committed CSS is ready to serve. Preserve `vercel.json` so the legacy redirects, host normalization and headers are applied. Documentation is excluded by `.vercelignore`.

See Vercel's [project settings documentation](https://vercel.com/docs/project-configuration/project-settings) and [build configuration guide](https://vercel.com/docs/builds/configure-a-build) for the current dashboard settings.

## 3. Connect the domain

In the project's Domains settings, assign `www.sundersulakshya.in` and `sundersulakshya.in`. The site's canonical preference is HTTPS www. Use the exact DNS records shown by Vercel at the active DNS provider; do not assume GoDaddy hosts the DNS just because it registered the domain. Avoid configuring an inverse www-to-apex redirect.

The production custom domain must be accessible without signing into Vercel. Keep preview protection as appropriate. The existing `*.vercel.app` noindex header is intentional; production SEO is configured for the custom domain.

## 4. Verify after deployment

- `/`, `/classes-and-pravachan/`, and `/social-media/` return 200. Click every navbar link on mobile and desktop.
- `/Classes%20%26%20Pravachan/` and `/Social%20Media/` permanently redirect to their lowercase replacements. Check old index.html aliases as well.
- `/robots.txt`, `/sitemap.xml`, favicons, stylesheets and the local book-cover WebP load successfully.
- The book cover loads without PDF.js; clicking Read Book opens the existing PDF reader.
- A nonexistent page returns a real 404.
- HTTPS and the preferred domain work without login or redirect loops.
- Production has no unintended noindex; previews remain protected or noindex.
- Complete the replacement `/api/youtube` integration before expecting live classes/playlists to populate. Its absence is deliberate, not a folder-routing defect.

Only after public access succeeds, submit the sitemap and inspect the three canonical pages in Search Console. This package has not been uploaded, deployed or submitted for indexing automatically.

## 5. Enable Vercel Web Analytics

All three pages and the 404 page load the shared `assets/js/analytics.js` initializer followed by Vercel's deferred `/_vercel/insights/script.js`. No npm installation or build step is required.

In the Vercel dashboard, select this project under Analytics and click Enable, then deploy the updated files. Visit the deployed site and check the Analytics dashboard for page views. The hosted tracking endpoint is provided by Vercel after enablement and deployment; a plain local static server does not provide it. Live data collection must be verified after deployment.

Official setup: https://vercel.com/docs/analytics/quickstart

## Motivation Videos API

`api/youtube-shorts.js` is a new Vercel server function, separate from the deliberately removed `api/youtube.js`. Set `YOUTUBE_API_KEY` in Vercel project environment variables (enable YouTube Data API v3 in the Google Cloud project), then redeploy. Do not put the key in HTML, JavaScript assets, or GitHub. Optionally set `YOUTUBE_CHANNEL_ID` to the channel's UC... ID; otherwise the function resolves @sulakshyamatimataji.

The API scans newest-first channel uploads in batches of 50 and returns at most ten matching videos, continuing past nonmatching uploads automatically. Each request scans at most 500 uploads to bound quota use; fewer than ten may be returned when the scan limit or channel end is reached. Motivation thumbnails use 4:5 frames. Successful responses are cached for 30 minutes. Private/deleted videos and live recordings are excluded. No credentials are required for the visible YouTube channel fallback.

YouTube Data API has no reliable Shorts classification field. This implementation uses duration greater than zero and up to 180 seconds as a provisional filter; regular short videos may appear too. It does not guarantee the exact Shorts tab, or classify motivation topics. Verify against the channel after enabling the key. An explicit curated playlist is required if exact selection is essential.

Test the function with Vercel or `vercel dev`; a plain static HTTP server does not run API functions.
