# Yash Chennawar Portfolio

Run locally like this:
```bash
npm install
npm run dev
```

```bash
cd backend
pip install -r requirements.txt
python app.py
```

## Editing content

Everything on the page comes from `src/data/resume.tsx`.

- **The two sentences at the top** are `intro`. Each part names a `company` from `work`, which supplies the logo, link and hover text. When a job ends, move it from the "Now" sentence to the first one.
- **Jobs and clubs** use `highlights`, one string per bullet.
- **Projects** marked `featured: true` get the large cards at the top.
- **Hackathons** can have an `award` (yellow badge) and a `project` (title of a project to link to).
- **Skills** are grouped. Any skill that matches a project's `technologies` becomes a filter.
- **Images** go in `public/img`. Aim for about 1200px wide for projects and 224px for logos, saved as WebP.

Colors for the light and dark themes are at the top of `src/app/globals.css`.
