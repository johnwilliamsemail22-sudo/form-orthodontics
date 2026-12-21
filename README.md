# Form Orthodontics

A static, editorial one-page website for Form Orthodontics — "Your smile. Your signature."

Built with plain HTML, CSS and JavaScript so it publishes directly to GitHub Pages with no build step.

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

Then visit http://localhost:8000

## Before launch — details to fill in

The page intentionally contains clearly marked placeholders. Replace them with real practice details:

- Orthodontist name, qualifications and a real portrait (currently a captioned placeholder photo)
- Authentic patient reviews (currently dashed placeholder cards — no reviews were invented)
- Practice address, phone, email and opening hours in the footer
- Social links (currently labelled "link to be added")
- Connect the consultation form to the practice inbox / booking system — submissions on this static page are not sent anywhere yet
- Payment options wording in the FAQ

Edit `index.html` directly for all copy and placeholder text. Styles live in `styles.css`, behaviour in `script.js`, photos in `assets/img/`.

## Publishing

Push to the `main` branch of this repository with GitHub Pages enabled from `/ (root)`.
