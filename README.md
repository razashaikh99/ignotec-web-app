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

The active catalogue has 12 original Ignotec guides and 152 original short business insights. `src/config/blogEditorial.json` holds each insight's independent introduction and practical guidance; `blogArticles.js` assembles the catalogue. The old publisher-based briefs have been replaced rather than relabelled. Active articles, metadata and structured data have Ignotec authorship and contain no imported publisher attribution, source dates, external reading links or third-party corporate announcements.

Every article has a different local 1600x1000 WebP photograph in `public/images/blogs/editorial/`. `blogEditorialImages.json` supplies paths and descriptive alt text to the browser. `blogImageCredits.json` records photo IDs, original URLs, photographer names, dimensions and integrity hashes for internal provenance; it is not imported into the application. Free photographs are used under the Unsplash licence, which does not require a visible credit. Premium and sponsored search results are excluded. Images were visually reviewed, with branded props, visible website branding and closely similar compositions replaced. The 151 unused publisher images have been removed; the nine older generic guide images remain because other website sections use them.

Cards and detail images use the same 16:10 ratio with object-cover so they fill their boxes. `node scripts/audit-blog-images.mjs` verifies all 164 distinct image paths, checksums, dimensions and perceptual fingerprints. The manual `download-editorial-images.mjs` utility downloads the curated selection and updates integrity records; downloads never run during a production build. Visually review any replacement photos before publication. Legacy import utilities and their source JSON files are historical preparation material, not the active catalogue.

New canonical article slugs omit publisher prefixes. `blogRedirects.json` maps the 152 previous URLs to their replacements; React and Vercel redirect visitors so existing links continue to work. The build renders all 164 article pages and the blog listing as readable HTML, with metadata, BlogPosting schema and `blog-sitemap.xml`. Canonicals use `https://ignotec.com` unless `VITE_SITE_URL` is set for the production build. Validate the catalogue after building with `node --test scripts/blog-content.test.mjs`.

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

## Digital Assets

`/digital-assets` and `/digital-assets/:assetSlug` share the reusable template in `src/pages/DigitalAssets/`. The two five-item navigation groups come from `src/config/digitalAssetsMenu.js`. All ten category configurations and the overview live in `src/config/digitalAssetPages.js`: hero copy, descriptions, local WebP images and alt text, five capability rows, technology choices, relevant guides and FAQs. The shared delivery process and labels are configured there too.

The template reuses the established service-page hero, alternating stories, sticky offerings, statement, technology marks and accessible featured-insight rotation. The overview adds a grouped category directory; category pages link to the other four assets in their group. Navigation and site search use the same canonical URLs. Product availability, delivery format, licensing and support are described as engagement-specific rather than implying immediate downloads, checkout or fabricated software releases.

The production build renders all eleven routes with early CSS, unique metadata, CollectionPage/ItemList/Breadcrumb/FAQ schema and a dedicated `digital-asset-sitemap.xml`, also included in the combined sitemap. Run `node --test scripts/digital-asset-pages.test.mjs scripts/service-pages.test.mjs scripts/industry-pages.test.mjs scripts/about-page.test.mjs scripts/blog-content.test.mjs` after building to validate the new pages and existing routes.

## Startup Enablement

`/startup-enablement` and `/startup-enablement/:startupSlug` use one template in `src/pages/Startup/`. `src/config/startupMenu.js` supplies the header's five Launch Your Startup and five Scale Your Startup links. Each of the ten definitions in `src/config/startupPages.js` configures the hero, original descriptions, local WebP images and alt text, offerings, technology choices, related guides and FAQs. The overview and shared process copy live in that configuration too.

The template uses the established service-page layout and shared configurable directory, process and question components. Category pages show the other four capabilities in their stage. The header and site search link to the canonical routes. Engagement copy describes scoped work and review responsibilities without inventing launch guarantees, customer results or immediately available team capacity.

The build renders eleven Startup pages with early CSS, unique metadata, matching Service/Breadcrumb/FAQ schema and `startup-sitemap.xml`, included in the combined sitemap. Run `node --test scripts/startup-pages.test.mjs scripts/digital-asset-pages.test.mjs scripts/service-pages.test.mjs scripts/industry-pages.test.mjs scripts/about-page.test.mjs scripts/blog-content.test.mjs` after building to validate all configured pages and existing content.
## Insights pages

The remaining Insights destinations use one collection/detail template in `src/pages/Insights`. Category copy, reading cards and downloadable-guide definitions live in `src/config/insightPages.js`; original briefs, illustrative scenarios, website notes and workshop outlines live in `src/config/insightEntries.js`. Existing `/insights/blogs` pages keep their own template and routes.

`npm run build` generates three local PDF guides from the original blog-guide content, then prerenders the 23 Insights routes with canonical metadata and structured data. The generated `insight-sitemap.xml` is also included in the combined sitemap. Workshop outlines do not imply scheduled events, and illustrative scenarios do not claim client results.

Verify built Insights pages with `node --test scripts/insight-pages.test.mjs`.

## Contact enquiry email delivery

Home and Contact Us share the EmailJS enquiry service. Setup, field mapping, mock-only test commands and manual verification are documented in [docs/contact-enquiries.md](docs/contact-enquiries.md). Local `.env` files are ignored; `.env.example` lists the three public configuration values. No private key is required.
