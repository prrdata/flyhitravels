# FLY-HI TRAVELS — Official Website

Modern, ultra-fast static website for **FLY-HI TRAVELS** (*Travel The World*) with bespoke destination visuals, complete service catalog, and 1-click WhatsApp booking integration (`+971 56 576 8043`).

Zero frameworks or build steps required — works out of the box on **Cloudflare Pages** and **GitHub Pages** for **$0/month**.

---

## Option 1: Host 100% Free on Cloudflare Pages (Recommended)
Cloudflare Pages gives you **unlimited bandwidth**, a global edge CDN (super fast across the UAE, Europe, and Asia), and free SSL/HTTPS.

### Fastest way (Drag & Drop — 60 seconds)
1. Go to [dash.cloudflare.com](https://dash.cloudflare.com) and create a free account.
2. Open **Workers & Pages** → **Create** → **Pages** → **Upload assets**.
3. Give your project a name (e.g., `fly-hi-travels`) — your free live URL becomes `https://fly-hi-travels.pages.dev`.
4. Drag and drop this entire folder into Cloudflare and click **Deploy site**.

### Auto-deploy from GitHub (Best for ongoing updates)
1. Push this folder to a GitHub repository.
2. In Cloudflare **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
3. Select your repository, leave **Build command** blank, set **Build output directory** to `/`, and click **Save and Deploy**.

---

## Option 2: Host 100% Free on GitHub Pages
1. Create a new repository on [github.com](https://github.com) (e.g., `fly-hi-travels`).
2. Push this folder to the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Launch FLY-HI TRAVELS website"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/fly-hi-travels.git
   git push -u origin main
   ```
3. In your repository go to **Settings** → **Pages** → under **Source**, choose **GitHub Actions** (this repo already includes `.github/workflows/deploy.yml`).
4. Your site will be live at `https://YOUR_USERNAME.github.io/fly-hi-travels/` in ~30 seconds.

---

## Preview Locally
```bash
python3 -m http.server 8080
```
Then open `http://localhost:8080` in your browser.
