# Portfolio website

Plain HTML, CSS and JavaScript. No installation or build step. Double-click `index.html` to preview.

## Files
| File | What it is | Edit it? |
|---|---|---|
| `js/data.js` | All your content | **Yes, this one** |
| `index.html` | Page structure and search/sharing text | Only the top `<head>` lines |
| `css/styles.css` | Design; colours are at the top | Optional |
| `js/app.js` | Builds the page | No |
| `assets/` | Images, fonts, CV | Add your files here |

## Before publishing (checklist)
Edit with any text editor (Notepad is fine; VS Code is easier).

- [ ] `data.js` → `profile.name`
- [ ] `index.html` → replace `[YOUR NAME]` (4 places, near the top)
- [ ] Photo: save a square image as `assets/images/me.jpg`, set `profile.photo`
- [ ] `contact`: email, linkedin, github, availability
- [ ] Contact form: see "Contact form" below
- [ ] `experience`: your real jobs
- [ ] `resume`: education, courses, CV file
- [ ] `skills`: replace `[Add other verified tools]`; delete anything you cannot demonstrate
- [ ] `projects`: check every problem, solution, feature and formula matches what you built
- [ ] `services` and `about`: check they describe what you really offer

Anything with a dashed outline on the site is still a placeholder.

## Common changes
**Project screenshot:** put it in `assets/images/projects/` (about 1600×900, under 300 KB; compress at squoosh.app). In that project set
`thumbnail: "assets/images/projects/sales.webp"` and `screenshots: ["assets/images/projects/sales.webp"]`, then `isSample: false`.

**New project:** copy a whole `{ ... }` block in `projects`, paste it, change `id` (must be unique) and the text. `categories` must be spelled exactly as in the `categories` list.

**New skill:** add `"Skill name"` inside the right `items` list, with a comma between items.

**CV:** put the PDF in `assets/cv/`, set `resume.cvFile: "assets/cv/Your-Name-CV.pdf"`.

**Testimonial:** `testimonials: [ { quote: "…", name: "…", role: "…" } ]` — real ones, with permission.

**Hero sample table:** the small raw/report demo is invented data inside `js/app.js` (search for "hero").

## Contact form
1. Create a free form at https://formspree.io and copy its address (`https://formspree.io/f/xxxx`).
2. Paste it into `form.endpoint` in `data.js`.
3. Send yourself a test message from the live site and confirm it arrives.

Without an endpoint, the form opens the visitor's email app (if `contact.email` is set). With neither, it tells the visitor the message was not sent.

## Publish free with GitHub Pages
1. Create an account at https://github.com.
2. **New repository**, named `yourusername.github.io`, set to **Public**.
3. **Add file → Upload files**. Drag in the *contents* of this folder (so `index.html` is at the top level), then **Commit changes**.
4. **Settings → Pages → Source: Deploy from a branch**, branch `main`, folder `/ (root)`, **Save**.
5. After a few minutes your site is at `https://yourusername.github.io`.

To update: edit `js/data.js` on GitHub (pencil icon) and commit. The site refreshes in a minute or two.

Optional, for link previews: add to the `<head>` of `index.html`, with your address and a 1200×630 image:
`<meta property="og:url" content="https://yourusername.github.io/">` and
`<meta property="og:image" content="https://yourusername.github.io/assets/images/share.png">`

## Protect confidential data
Everything you upload is public, including hidden sheets and old versions in the repository. Rebuild screenshots with invented data rather than blurring real ones. Do not upload work files, and check you are allowed to show work made for an employer.
