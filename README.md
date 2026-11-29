# Tirtha Biswas Portfolio + Admin CMS

This package preserves the supplied portfolio design and adds a Supabase-backed admin page.

## Files
- `index.html`: existing portfolio with CMS loader added.
- `admin.html`: secure admin interface at `/admin.html`.
- `js/config.js`: Supabase URL and anon key placeholders.
- `js/site-content.js`: reads saved public content.
- `js/admin.js`: admin login and content editor.
- `supabase/schema.sql`: database table and row-level security policies.

## Setup
1. Create/open a Supabase project.
2. In SQL Editor, run `supabase/schema.sql`.
3. In Authentication > Users, create the one admin user `tirthabiswas37@gmail.com` and set a strong password. Disable public signups in Authentication settings.
4. In Storage, create a bucket named `portfolio-media`.
5. Copy Project URL and anon/public key into `js/config.js`. Never use the service_role key in browser code.
6. Upload the contents of this folder to the root of your GitHub Pages repository.
7. Open `https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/admin.html`.

## Important
- Existing website design and built-in content remain the fallback until CMS content is saved.
- Admin changes are stored in Supabase and do not require editing HTML each time.
- This first CMS version provides editable hero/about/contact fields, projects, services, skills, and accent color. Additional sections (case studies, testimonials, experience, tools, SEO, resume and image uploader) can be added in the next iteration.
- GitHub Pages is static hosting; authentication and database security are enforced by Supabase RLS.
