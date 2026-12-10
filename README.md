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

- The registered pages are `/`, `/contact`, `/insights/blogs`, and `/insights/blogs/:slug` (original Ignotec guides). Unmatched routes redirect to the home page.
- Some content is sample data.
- Enquiry delivery, newsletter subscription, search, and language switching still need service integrations or implementation.

## Production Build

```bash
yarn build
yarn preview
```

Deploy the generated `dist/` directory to a static hosting provider. When adding additional client-side pages, configure the host to serve `index.html` for application routes so direct visits and refreshes work with `BrowserRouter`.

## Blog catalogue

`src/config/blogGuides.js` contains 12 original Ignotec guides. `src/config/blogResources.json` contains a snapshot of 152 publicly listed article titles and source links: Expando (103), Digital Minds (43), and Digital Marketing Agency (6). External articles remain on their publishers' websites; their bodies and images are not republished. Review these references periodically because source URLs can change.

The build generates readable HTML for the blog index and each original guide, plus `dist/blog-sitemap.xml`. Serve these generated files before the SPA fallback. Submit `/blog-sitemap.xml` to your search tooling, or reference it from your deployment's main sitemap. Canonical URLs default to `https://ignotec.com`; set `VITE_SITE_URL` at build time when deploying to a different production origin. Metadata, BlogPosting structured data, visible FAQs and internal links describe the original content; they do not guarantee search or AI citations. External references are excluded from Ignotec's sitemap.

Validate the generated blog catalogue after building with `node --test scripts/blog-content.test.mjs`.
