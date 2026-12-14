# Ignotec — Corporate Portfolio

A responsive software house portfolio built with React, recreating Ignotec's existing WordPress design as a component-based frontend.

The website showcases services, industry solutions, insights, technology partners, and career opportunities, with an enquiry form for prospective clients.

> **Status:** Frontend migration in progress. Home, Contact and the Blogs listing are implemented. Additional pages and backend integrations are pending.

## Features

- **Responsive navigation:** Animated mega menus for Services, Solutions, Digital Assets, Startup Enablement, and About Us. Mobile menus use an accordion with one dropdown open at a time.
- **Hero carousel:** Autoplay, swipe gestures, desktop arrows, and clickable pagination with an active indicator.
- **Featured insights:** Reusable cards with images and animated hover content.
- **Statistics and services:** Responsive carousels for company figures and service offerings.
- **Technology partners:** A data-driven logo grid with white cards for transparent assets.
- **Careers banner:** A full-width image section with an Explore Careers call to action.
- **Contact form:** Searchable country selection with flags, phone validation, inline errors, and normalized submission payloads.
- **Footer:** Service and resource links, newsletter email validation, social icons, and policy links.

## Tech Stack

| Area | Technology |
| --- | --- |
| UI | React 19, JavaScript / JSX |
| Build tooling | Vite 8 |
| Styling | Tailwind CSS 4, Plus Jakarta Sans |
| Routing | React Router 7 |
| Carousels | Swiper |
| Country selection | React Select, Country Flag Icons |
| Phone validation | libphonenumber-js |
| Icons | Lucide React, React Icons |
| Code checks | ESLint, Node.js test runner |

## Getting Started

Use **Node.js 24+** and **Yarn Classic 1.22.x**. The repository includes `yarn.lock` for consistent dependency installation.

From the project directory:

```bash
yarn install --frozen-lockfile
yarn dev
```

Open the local URL printed by Vite in your terminal. No environment variables are required for the current frontend preview. Google Fonts requires an internet connection; a sans-serif fallback is configured.

## Commands

| Command | Purpose |
| --- | --- |
| `yarn dev` | Start the development server with hot reload |
| `yarn build` | Generate the production build in `dist/` |
| `yarn preview` | Preview the production build locally |
| `yarn lint` | Run ESLint across the project |
| `node --test src/validations_schemas/contact_validation_schema.test.js` | Run contact validation and payload tests |

## Project Structure

```text
src/
├── assets/images/          # WebP site imagery and named exports
├── components/             # Shared UI, navigation, contact form, and layout
├── config/                 # Page content, navigation, footer, and cards
├── pages/                  # Home, Contact, and Blogs with page-specific sections
├── router/index.jsx        # Client-side route definitions
├── utils/                  # Shared page setup
├── validations_schemas/    # Form validation, normalization, and tests
├── index.css               # Tailwind theme, global styles, and animations
└── main.jsx                # Application entry point
```

## Content and Styling

- Edit home page copy and card data in `src/config/index.js`.
- Add raster images as WebP to `src/assets/images/` and export them from its `index.js`.
- Keep state and handlers in the component or page's `index.function.js` and render them from `index.jsx`.
- Use the shared `Text`, `InputField`, `ErrorText`, and `SectionContainer` components for recurring markup.
- Manage fonts and theme tokens in `src/index.css`; the Google Fonts stylesheet is linked in `index.html`.
- Use `src/components/Button/` for consistent uppercase text, padding, and rounded button styling. It supports internal links, external links, click handlers, variants, and optional icons.
- Add new pages to `src/router/index.jsx` and update the relevant navigation destinations.

## Form Behavior

The contact form requires first name, last name, a valid contact number, country, and acceptance of the Terms & Conditions. Email and message are optional; an entered email is validated, and messages are limited to 2,000 characters.

Valid contact submissions print a trimmed payload to the browser console, including the phone number in international format and the selected country name/code. Newsletter submissions also validate the email and log a preview payload.

**Neither form currently sends data to a server or email service.** Confirmation messages describe the local preview behavior.

## Performance

- The contact form and its dependencies load when the section approaches the viewport.
- Below-the-fold images use lazy loading.
- Country flags load as separate SVG assets instead of one stylesheet containing all flags.
- Site illustrations and logos use WebP. The favicon and country flags are SVG icons.

## Current Limitations

- The registered pages are `/`, `/contact`, `/insights/blogs`, and `/insights/blogs/:slug` (Ignotec guides and industry briefs). Unmatched routes redirect to the home page.
- Some content is sample data.
- Enquiry delivery, newsletter subscription and language switching still need service integrations or implementation. Site search currently covers the available pages and blog catalogue locally.

## Production Build

```bash
yarn build
yarn preview
```

Deploy the generated `dist/` directory to a static hosting provider. When adding additional client-side pages, configure the host to serve `index.html` for application routes so direct visits and refreshes work with `BrowserRouter`.

## Blog catalogue

`src/config/blogGuides.js` contains 12 original Ignotec guides. `src/config/blogResources.json` records 152 source articles: Expando (103), Digital Minds (43), and Digital Marketing Agency (6). Each source article now has a unique internal slug and an original, source-attributed overview and practical takeaway in `src/config/blogResourceSummaries.json`. These are editorial summaries, not copies of the publishers' full articles. Promotional claims, historical statistics and source awards are not represented as Ignotec's achievements.

`src/config/blogArticles.js` combines all 164 entries for cards, detail pages and site search. Every card opens `/insights/blogs/:slug` within Ignotec. Source names and original dates remain visible; source URLs are kept for provenance and structured data rather than card navigation. Related-guide links also stay internal.

All blog images are committed as genuine WebP files in `public/images/blogs/`. The 151 available source images are downloaded locally; nine additional topic photographs support the original guides and the source article without a featured image. `blogLocalImages.json` supplies only local paths and credit names to the client. `blogImageCredits.json` records origins, byte sizes and hashes for editorial asset tracking. The application does not fetch article images from third-party hosts. Cards preserve source-banner proportions, and only images for visible cards load. The source-preparation and image-download scripts are manual editorial utilities and are never invoked by the build. The downloader converts PNG/JPG inputs with Sharp before saving; `node scripts/convert-blog-images.mjs` converts existing catalogue images and updates both manifests, validating dimensions and transparency before removing the originals.

The build generates readable HTML for all 164 detail pages and the blog index, plus `dist/blog-sitemap.xml`. Serve these generated files before the SPA fallback. Submit `/blog-sitemap.xml` to your search tooling, or reference it from your deployment's main sitemap. Canonical URLs default to `https://ignotec.com`; set `VITE_SITE_URL` at build time when deploying to a different production origin. Summary structured data identifies the source article through `isBasedOn`; the source date is not assigned as an Ignotec publication date. Metadata and structured data do not guarantee search or AI citations.

Validate the generated blog catalogue after building with `node --test scripts/blog-content.test.mjs`.

## Service pages

`/services` is the overview and `/services/:serviceSlug` renders a single shared template from `src/pages/Services/`. All 20 navigation services have their own entry in `src/config/servicePages.js`: hero copy, metadata, image choices and alt text, two introduction sections, five offerings, technology choices and FAQs. `servicePageShared.js` holds the common labels, image catalogue and division-level content; `serviceInsights.js` maps each division to existing internal guides. Edit the configuration rather than making a new page component for another service. Existing legacy service paths redirect to their canonical replacements.

The page includes scroll reveals, alternating image sections, a sticky offerings introduction, a full-width statement, technology marks, an accessible three-tab highlight carousel, related guides, FAQs and contact links. Motion respects the visitor's reduced-motion preference; highlight rotation pauses when off-screen, hovered or focused, and has an explicit pause control. Images are local WebP files; additional asset provenance is in `serviceImageCredits.json`. The approach statement describes Ignotec's delivery principles and does not represent a client testimonial or partnership endorsement.

After Vite builds, `scripts/generate-service-pages.mjs` renders the actual shared React page into 21 HTML routes, including its page stylesheet before JavaScript runs. Every service gets its own title, description, canonical URL, social image, Service/Breadcrumb/FAQ structured data and visible question answers. The overview lists all 20 service links. `dist/service-sitemap.xml` lists these routes; `dist/sitemap.xml` combines them with the other registered pages and blog articles. A basic `robots.txt` referencing the sitemap is generated if the build does not already contain one. Serve generated route files before the SPA fallback. Helpful content and markup support discovery but do not guarantee rankings or AI citations.

Run `node --test scripts/service-pages.test.mjs scripts/blog-content.test.mjs` after a build to validate service-menu coverage, unique configurations, local images, generated pages and SEO data.

Generated service and blog pages include flat `.html` files for extensionless direct visits as well as directory indexes. `vercel.json` enables clean URLs, redirects the four legacy service paths and rewrites only the client-rendered contact/careers routes, preserving generated HTML, image files and sitemaps. Set `VITE_SITE_URL` to the intended public origin before production builds.

## Industry pages

`/industries` and `/industries/:industrySlug` use one reusable template in `src/pages/Industries/`. `src/config/industryPages.js` supplies all ten sectors' hero copy, introductions, offerings linked to real service pages, local images and alt text, delivery stages, illustrative engagement ideas, relevant internal articles, technology choices and FAQs. Shared labels and delivery priorities are configured there too. The sector names and slugs follow `industryMenu.js`, including the existing `professional_and_business_services` slug.

The layout follows the reviewed financial-services reference: an overlapping hero, image introduction, sticky offerings, horizontally scrollable priority cards, delivery carousel, dark capability band, technology marks, featured articles, related guides and an engagement carousel. Priorities scroll on touch or through arrow controls. Automatic carousels pause off-screen, on hover or focus and through their pause controls, and respect reduced motion. The technology marks describe capabilities; the delivery stages and illustrative engagements are Ignotec content, not third-party awards, testimonials or claimed client outcomes.

Header, footer and search now link to the industry routes. Old `/solutions` URLs redirect to their corresponding industry pages in the client and on Vercel. The build renders eleven industry HTML pages from the same React template, with local page CSS, unique metadata, matching structured data and `industry-sitemap.xml`; the combined sitemap includes them too. Asset origins are recorded in `industryImageCredits.json`, and every downloaded raster asset is local WebP. Browser review profiles and screenshots belong outside the repository in the system temporary directory.

After building, run `node --test scripts/industry-pages.test.mjs scripts/service-pages.test.mjs scripts/blog-content.test.mjs` to verify menu coverage, service links, image formats, generated HTML, structured data, sitemaps and existing pages.

## About Ignotec

`/about` uses the shared company content in `src/config/aboutPage.js`. Its eight company sections match the About navigation: who we are, mission and vision, approach, portfolio, collaborations, team, life at Ignotec and global presence. Header links and the hero's section index open the corresponding fragment on the same page; the old `/about/:section` paths redirect to those fragments in React and Vercel. Careers and contact links continue to open their own pages.

The reference supplies the visual direction: a charcoal and white hero, section navigation, line illustration, dark mission/values and approach sections, horizontal portfolio/team cards, a workplace mosaic and contact tabs. The balloon is an original inline SVG; new raster photos are local WebP with origins in `aboutImageCredits.json`. Photographs illustrate working environments and capabilities. Team cards describe disciplines, portfolio cards are labelled illustrative project directions, collaboration content invites enquiries and global presence provides verified contact routes without inventing staff biographies, client work, offices, awards or partnership claims.

The production build renders `/about` into readable HTML from the same component, includes its styles before JavaScript runs, adds AboutPage/Organization/Breadcrumb schema and includes the canonical URL in the combined sitemap. Section scrolling and illustration motion respect reduced motion; horizontal tracks support touch, keyboard focus and arrow buttons, and contact tabs support arrow/Home/End keys. Validate after building with `node --test scripts/about-page.test.mjs scripts/industry-pages.test.mjs scripts/service-pages.test.mjs scripts/blog-content.test.mjs`.
