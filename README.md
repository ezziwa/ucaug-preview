# Uganda Counselling Association — website

Astro 5 + Tailwind 4 rebuild of ucaug.org. Static pages with a PHP form handler for the contact, referral and verification forms.

## Pages

| Page | Route |
|---|---|
| Home | `/` |
| About | `/about/` |
| Services and membership | `/services/` |
| Events | `/events/` |
| Questions and answers | `/faq/` |
| Find or verify a counsellor | `/find-a-counsellor/` |
| Contact | `/contact/` |
| Not found | `/404.html` |

News stays on the WordPress site at `https://news.ucaug.org`. Membership applications are handled by the app at `https://register.ucaug.org`.

## Run it

```bash
npm install
npm run dev       # local development at http://localhost:4321
npm run build     # production build in dist/
npm run preview   # preview the production build (Astro prints the port)
```

## Where things live

- `src/data/site.ts` — contact details, navigation, statistics, values, focus areas, membership categories and fees.
- `src/data/services.ts` — the seven services, descriptions and images.
- `src/data/team.ts` — president, board and past president.
- `src/data/events.ts` — event archive and the annual rhythm.
- `src/data/news.ts` — the three news items shown on the home page.
- `src/data/faqs.ts` — all questions and answers.
- `src/data/timeline.ts` — the history milestones.
- `src/assets/photos/` — optimised images used by the site. The original, full-size resources remain in `resources/` (not deployed).
- `src/styles/global.css` — design tokens, typography, components and the motion system.
- `src/scripts/main.ts` — scroll reveals, counters, tabs and FAQ behaviour.
- `src/scripts/forms.ts` — form timestamps and success/error messages.
- `public/send-message.php` — form handler.
- `public/.htaccess` — HTTPS, caching, security headers and old WordPress redirects.

## Forms and spam protection

All forms post to `/send-message.php`. The handler:

1. Rejects submissions that fill the hidden honeypot.
2. Rejects submissions sent less than 2 seconds after the page loaded (when JavaScript is available).
3. Rate-limits each IP to 5 submissions per hour.
4. Validates required fields, consent, the return path and link counts server-side.
5. Emails the submission to `counsellingassn@gmail.com` with `Reply-To` set to the sender.

If `mail()` is unavailable on the host, the form will redirect with `?error=2`. Confirm that the server can send mail from an address at `ucaug.org` before launch.

The PHP handler is designed for PHP 8+ on Apache. It uses the system temp directory for the rate-limit files and fails open if that directory is not writable.

## Preview deployment (GitHub Pages)

The repository includes `.github/workflows/pages.yml`, which publishes a client preview to GitHub Pages on every push to `master` or `main`.

1. Create a **public** repository on GitHub. Private repositories need a paid GitHub plan for Pages.
2. Push this project to it:
   ```bash
   git remote add origin https://github.com/<user>/<repo>.git
   git push -u origin master
   ```
3. In the repository: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. The workflow builds with `BASE_PATH=/<repo>/` and `SITE_URL=https://<user>.github.io`, prefixes the root links, and deploys to:
   `https://<user>.github.io/<repo>/`

If the repository is named `<user>.github.io`, the workflow detects it and builds at the root instead.

The preview is deliberately **noindex** (`meta robots` and `robots.txt`), the PHP handler and `.htaccess` are removed from the artifact, and the forms show a disabled preview notice. News, membership portal links and old WordPress redirects do not work on Pages — use the Apache/PHP build for those.

For a later custom preview domain such as `preview.ucaug.org`, add a `public/CNAME` file, set `BASE_PATH=/` and `SITE_URL=https://preview.ucaug.org` in the workflow, and point the subdomain's CNAME at `<user>.github.io`.

The workflow relies on `scripts/prefix-links.mjs` because the project uses root-relative links. Production builds with `BASE_PATH=/` are untouched.

## Deployment

1. Run `npm run build`.
2. Upload the contents of `dist/` to the web root for `ucaug.org` (the folder already includes `.htaccess`, `send-message.php`, robots and sitemap files).
3. Confirm the host serves `index.html` for directory requests and runs PHP for `send-message.php`.
4. Check the redirects in `.htaccess` against the old WordPress URLs — they point retired pages and posts to `https://news.ucaug.org/`.

The canonical domain, sitemap and structured data all use `https://ucaug.org`.

## Notes for launch

- `register.ucaug.org` and `news.ucaug.org` are linked as agreed, but were not resolving when this build was prepared. They need to be live before launch.
- The Vice President portrait is cropped from the 2026 announcement graphic. Replace `src/assets/photos/team/lutaaya.jpg` with an original studio portrait when it is available.
- Photography: confirm written consent for identifiable people, especially in counselling or community scenes, and add photographer credits where required.
- The forms collect personal data. Add a privacy notice (Uganda Data Protection and Privacy Act 2019) before launch and link it from the footer.
- The membership fees and statistics came from the existing site and older draft. Confirm them with the board before publishing.
