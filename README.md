<<<<<<< HEAD
# Shobana Shanmugasamy — Portfolio Site

Static site. No build step, no dependencies. Two files:
- `index.html` — the portfolio
- `resume.html` — the résumé (has a "Download / Print PDF" button that uses the browser's print-to-PDF)

## Deploy to GitHub Pages (free)

You'll need: a GitHub account, git installed locally.

1. Create a new repo on GitHub, e.g. named `shobana-portfolio`. Leave it empty (no README/license) — public repo (GitHub Pages on free accounts requires public repos unless you're on GitHub Pro/Team).

2. On your machine, in this folder, run:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio site"
   git branch -M main
   git remote add origin https://github.com/<your-username>/shobana-portfolio.git
   git push -u origin main
   ```

3. On GitHub: go to the repo → **Settings → Pages** → under "Build and deployment", set **Source = Deploy from a branch**, **Branch = main**, folder = `/ (root)` → **Save**.

4. Wait ~1 minute. Your site will be live at:
   ```
   https://<your-username>.github.io/shobana-portfolio/
   ```
   GitHub shows the exact URL at the top of the Pages settings page once it's built.

## Updating the site later

Edit `index.html` or `resume.html`, then:
```bash
git add .
git commit -m "Update portfolio"
git push
```
Live in under a minute, no redeploy step needed.

## Custom domain (optional, later)

If you buy a domain (e.g. from Namecheap, ~$12/yr, or Google Domains successor Squarespace Domains):
1. In the repo, add a file named `CNAME` (no extension) containing just your domain, e.g. `shobanashanmugasamy.com`.
2. At your domain registrar, add these DNS records:
   - `A` records for the apex domain pointing to GitHub's IPs: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `CNAME` record for `www` pointing to `<your-username>.github.io`
3. Back in repo Settings → Pages, enter the custom domain and enable "Enforce HTTPS" once it verifies (can take a few hours).
=======
# portfolio
Public Journalism Portfolio
>>>>>>> 5330d230c70f2ced1122c1f3be7191391e037b2b
