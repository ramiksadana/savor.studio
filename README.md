# savor.studio

Static website for Savor Studio, a fitness studio in West Berkeley.

Plain HTML/CSS/JS with no build step. Everything the site serves lives in `docs/`:

| File | What it is |
|---|---|
| `index.html` | Home: intro, highlighted weekly classes, studio news |
| `schedule.html` | Full weekly class schedule and class descriptions |
| `new-students.html` | What to expect, rates, FAQ, studio policies |
| `teachers.html` | Teacher bios and studio history |
| `contact.html` | Inquiry form (validates, does not send anywhere) |
| `thanks.html` | Shown after a valid form submission |
| `site.js` | "Today at the Studio" sidebar + form validation |
| `style.css` | All styling |
| `CNAME` | Custom domain for GitHub Pages |

To preview locally: `python3 -m http.server -d docs 8000` then open http://localhost:8000.

## The contact form

The form checks required fields, email, phone and zip format, shows inline
errors, then shows "Sending..." and redirects to `thanks.html`. No data is
transmitted or stored. To make it real later, point the form's `action` at a
form service (Formspree, Basin, Netlify Forms, etc.) and remove the
`setupForm` submit handler in `site.js`.

When you change the weekly schedule, update both the table in
`schedule.html` and the `SCHEDULE` object at the top of `site.js` (it powers
the "Today at the Studio" sidebar box).

## Hosting (GitHub Pages)

1. Push this repo to GitHub (the repo must be **public** on a free account).
2. Repo **Settings → Pages → Build and deployment**: Source = *Deploy from a branch*,
   Branch = `main`, folder = `/docs`.
3. At your domain registrar, add DNS records:
   - `A` records for the apex `@` → `185.199.108.153`, `185.199.109.153`,
     `185.199.110.153`, `185.199.111.153`
   - `CNAME` for `www` → `<your-github-username>.github.io`
4. Back in Settings → Pages, confirm the custom domain and tick **Enforce HTTPS**
   once the certificate is issued (can take up to an hour).

Photos are from Unsplash (Unsplash License).
