# Cybersecurity consultancy site (GitHub Pages)

A simple static website you can host for free on GitHub Pages and later point to your own domain.

## Folder layout

```
cybersecurity-portal/
├── index.html          # Main page
├── css/styles.css      # Styling
├── js/config.js        # ← Edit company name, services, testimonials, contact
├── js/main.js          # Renders content from config
├── .nojekyll           # GitHub Pages helper
└── README.md
```

## Customize your site

Open **`js/config.js`** and update:

- `companyName`, `email`, `phone`, `address`
- `stats` (years, engagement counts)
- `services` and `testimonials` (use real client quotes with permission)
- `social.linkedin`
- Hero and experience text

Save and refresh the page locally to preview.

## Preview locally

Open `index.html` in a browser, or from this folder:

```bash
npx --yes serve .
```

Then visit the URL shown in the terminal (usually http://localhost:3000).

## Publish on GitHub Pages

1. Create a new repository on GitHub (e.g. `cybersecurity-portal`).
2. Push this folder:

   ```bash
   git init
   git add .
   git commit -m "Initial consultancy website"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
   git push -u origin main
   ```

3. On GitHub: **Settings → Pages → Build and deployment**
   - Source: **Deploy from a branch**
   - Branch: **main** / **/ (root)**
4. After a minute or two, the site is live at:

   `https://YOUR_USERNAME.github.io/YOUR_REPO/`

## Custom domain later

1. Buy a domain from any registrar.
2. Add a DNS record (often `CNAME` `www` → `YOUR_USERNAME.github.io`, or `A` records for apex—see [GitHub docs](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site)).
3. In repo **Settings → Pages**, enter your custom domain and enable HTTPS.

## Notes

- The contact form uses `mailto:`—visitors send email from their own mail client. For a form that sends without opening email, you’d need a third-party form service or backend later.
- Replace sample testimonials before pitching to clients.