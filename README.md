# MISL Research Sites

A static research site for the Manufacturing and Intelligent Systems Lab (MIS Lab), with Digital Twin, Robotics, and Additive Manufacturing hubs and their project pages. The site is served at `https://research.mislab.ca/`.

- `index.html`: redirects visitors to the main MIS Lab Technologies page
- `industry-ai/`, `robotics/`, `digital-twin/`, and `additive-manufacturing/`: research hubs
- `projects/<project>/`: project pages, including project-specific CSS, JavaScript and images
- `assets/`: shared styles, scripts and images; `assets/css/mobile.css` contains shared small-screen safeguards
- `sitemap.xml` and `robots.txt`: search-engine discovery for the research pages
- `templates/project/`: starting point for a new project page; it is excluded from the sitemap

Preview locally with `py -m http.server 8000 --bind 127.0.0.1` from this folder, then open `http://127.0.0.1:8000/digital-twin/`, `http://127.0.0.1:8000/robotics/`, or `http://127.0.0.1:8000/additive-manufacturing/`. The root page redirects to the main site. Projects use shared assets as well as their local files; update these paths, inbound links, and redirects if moving a page. The original repositories remain separate; updates do not sync automatically.

The Industry AI hub is available at `/industry-ai/`. Its filter checkboxes use the tag IDs in `data-tags` on each project card; tag buttons use the same IDs. Keep duplicate cards for the same project in sync, including their `data-project` identifier, so filter results count unique projects. A project must match every selected tag, including multiple selections in the same group. Without JavaScript, all project sections remain browsable.

To add a project, copy `templates/project/` to `projects/<project-name>/`, replace its placeholders, and remove its noindex tag. Add a card and links from each relevant hub, including matching return links on the project page. Add its absolute URL to `sitemap.xml`, then check local links, images, navigation, and mobile and desktop layouts. Exclude redirects and templates from the sitemap.

## Search and analytics

The sitemap is available at `https://research.mislab.ca/sitemap.xml` after publication; `robots.txt` points crawlers to it. In Google Search Console, submit that URL under **Sitemaps** and check the report for fetch or parsing errors. Update the sitemap whenever public pages are added, moved, or removed.

`assets/js/site-analytics.js` configures Google Analytics 4 measurement ID `G-9YJBQLJK8V` on the hubs and project pages. It sends the standard page view and records labeled resource links as `resource_click` events. In Analytics, use **Reports → Engagement → Pages and screens** for page views. Verify collection in Realtime after publishing changes; the stream's configured website URL should match `https://research.mislab.ca/`. Avoid putting personal information in tracked URLs or resource identifiers.

## URL migration plan

The existing sites remain live until hosting and redirects are configured. Map old addresses to their new equivalents:

- `https://humandt.mislab.ca/` → `https://research.mislab.ca/digital-twin/`
- `https://humandt.mislab.ca/modeling/` → `https://research.mislab.ca/projects/human-twin-modeling/`
- `https://humandt.mislab.ca/lightpose/` → `https://research.mislab.ca/projects/lightpose/`
- `https://humandt.mislab.ca/precnet/` → `https://research.mislab.ca/projects/precnet/`
- `https://humandt.mislab.ca/gatedmlp/` → `https://research.mislab.ca/projects/gatedmlp/`
- `https://humandt.mislab.ca/trust/` → `https://research.mislab.ca/projects/trust-aware-collaboration/`
- `https://robotics.mislab.ca/` → `https://research.mislab.ca/robotics/`
- `https://robotics.mislab.ca/robotic-disassembly/` → `https://research.mislab.ca/robotics/`
- `https://robotics.mislab.ca/robotic-disassembly/screw-detection-localization/` → `https://research.mislab.ca/projects/screw-detection-localization/`
- `https://robotics.mislab.ca/robotic-disassembly/ai-assembly-instruction/` → `https://research.mislab.ca/projects/ai-assembly-instruction/`

Account for both trailing-slash and `index.html` variants when configuring redirects. These mappings are a plan, not active redirects. Configure and test redirects at the old domains before changing them or disabling their current hosting.
