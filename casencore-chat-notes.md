# CaseNCore Project Notes

**Last updated:** December 8, 2026  
**Workspace:** `D:\shahzaib\web-apps\casencore`  
**Status:** Local development. The homepage, example builds, for businesses, consultation, product catalog, product detail pages, and Custom PC Builder are implemented.

## Project overview

CaseNCore is a custom PC and component business. The website helps individuals choose a gaming PC, creative workstation, development machine, office PC, or upgrade. It also helps companies discuss multiple PCs and department-specific requirements for an office rollout.

The original brief considered online orders. The agreed scope is a product showcase and consultation website. Customers browse specifications, plan a build, and contact CaseNCore for pricing and availability. The site does not display prices or provide a cart, checkout, or online payments.

**Business WhatsApp:** +92 371 2439616. The site uses this number by default and can override it with `NEXT_PUBLIC_WHATSAPP_NUMBER` in international digits-only format.

## Technology and design

- **Application:** Next.js App Router, React, and TypeScript.
- **Styling:** Tailwind CSS and custom responsive CSS. The current design uses a dark gaming studio palette and blue accents drawn from the logo.
- **Brand assets:** The original `cnc-logo.png` is used in the site header, footer, and exported build PDF. Oxanium is served locally for the hero and selected page headings.
- **Animation:** GSAP handles hero text transitions. The carousel features a gaming tower, a workstation, and a GPU upgrade, with manual controls, pause behavior, and reduced motion support.
- **Catalog:** Typed sample data in `app/products/catalog.ts`. This data supplies the catalog, individual product pages, compatibility checks, and PDF export. There is no database or admin dashboard in the current version.
- **PDF generation:** `pdf-lib` generates the downloadable build summary on the server.

## Implemented pages and features

| Page | Route | Current functionality |
| --- | --- | --- |
| Homepage | `/` | Studio carousel, PC recommendations by workload, 1-minute PC Finder quiz, component showcase, assembly standards & 9:16 Build Reels showcase, corporate office setup section, upgrade guidance, consultation process, FAQs, and WhatsApp/Call/Form consultation. |
| Example Builds | `/builds` | Workload-filtered reference configurations with verified parts lists, compatibility badges, WhatsApp quote requests, PDF download links, and one-click loading into the PC Builder. |
| For Businesses | `/business` | Department-based PC configurations, office rollout process, business FAQs, and an interactive office rollout brief planner with WhatsApp and clipboard export. |
| Consultation | `/consultation` | Dedicated consultation hub with WhatsApp chat, direct `tel:` call action, guided PC inquiry form with live summary export, and preparation checklists. |
| Products catalog | `/products` | Search by model, brand, or specs. Combine category and brand filters. Browse 14 sample models across GPUs, processors, motherboards, memory, storage, power supplies, and cases. |
| Product details | `/products/[slug]` | Key specs, technical details, model-specific compatibility notes, related parts, manufacturer references, and price inquiry. **Use in PC Builder** opens the builder with that product selected. |
| Custom PC Builder | `/pc-builder` | Choose a case first, followed by processor, motherboard, memory, storage, graphics, and power supply. A selection advances automatically. **Back** lets visitors revisit a step. The **Your Build** panel shows the selected case preview, transparent PNG thumbnails, and controls to edit or remove individual parts. |
| Build PDF download | `/pc-builder/pdf` | Downloads `casencore-pc-build.pdf` with the original logo, selected parts, and compatibility notes. Visitors can also save a partial build. |

The builder offers four sample cases: Fractal Design Pop Air Black Solid, NZXT H5 Flow RGB (2024) Black, Phanteks XT Pro Ultra Black, and Corsair 4000D Airflow Black. Its sample parts include both AM4 and AM5 platforms.

The compatibility rules check CPU socket, RAM generation, M.2 NVMe fit, motherboard and case form factor, GPU length, and PSU format, length, wattage, and GPU connectors. The builder flags when a dedicated GPU is required. BIOS support and exact RAM validation are identified for manual review. Final fit, cooling, availability, and whole-system power needs are confirmed during consultation.

The site's floating WhatsApp icon is present across routes. Product inquiries include the model name. On the builder's **Review** step, visitors are asked to download the PDF, open WhatsApp, and manually attach and send it to CaseNCore for a price quote.

## Main implementation files

| Area | Files |
| --- | --- |
| Homepage and hero | `app/page.tsx`, `app/studio-hero.tsx`, `app/build-guide.tsx`, `app/pc-finder.tsx`, `app/component-showcase.tsx`, `app/build-reels.tsx`, `app/build-reels-data.ts` |
| Example builds | `app/builds/page.tsx`, `app/builds/builds.ts`, `app/builds/builds.css` |
| For businesses | `app/business/page.tsx`, `app/business/office-planner.tsx`, `app/business/business.css` |
| Consultation | `app/consultation/page.tsx`, `app/consultation/consultation-form.tsx`, `app/consultation/consultation.css` |
| Shared layout and contact | `app/layout.tsx`, `app/site-chrome.tsx`, `app/contact.ts`, `app/globals.css` |
| Catalog and product pages | `app/products/page.tsx`, `app/products/[slug]/page.tsx`, `app/products/catalog.ts`, `app/products/images.ts` |
| PC Builder and PDF | `app/pc-builder/page.tsx`, `app/pc-builder/builder.tsx`, `app/pc-builder/compatibility.ts`, `app/pc-builder/pdf/route.ts` |
| Visual assets | `cnc-logo.png`, `public/studio/`, `public/builds/`, `public/components/`, `public/products/cutouts/`, `public/fonts/` |

## Pending work

1. **Actual inventory and photography:** Replace or expand sample listings with the business's confirmed product list and approved images. The catalog and detail pages currently use category illustrations, while the builder uses transparent product cutouts.
2. **Catalog management and deployment:** Decide whether CaseNCore staff need a database and admin dashboard for catalog updates. Hosting and production deployment still need to be arranged.

## Local development and verification

From the project directory on Windows, use:

```powershell
npm.cmd install
npm.cmd run dev
```

Open [http://localhost:3000](http://localhost:3000). The available project checks are `npm.cmd run lint`, `npm.cmd run typecheck`, and `npm.cmd run build`.

Previous implementation checks passed for lint and production builds, including TypeScript compilation. Local checks covered catalog filtering, detail routes and missing product handling, builder compatibility and auto-advance, part removal, product PNG loading, branded PDF generation, and the WhatsApp quote flow. This update only changes documentation.
