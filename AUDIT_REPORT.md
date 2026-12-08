# Portfolio audit and completion report

Audit target: the existing Vite + React application in `D:\ashishrdsharma`. The implementation keeps that framework and the existing single-page structure.

## Findings

| Issue | Location | Severity | Required fix | Status |
|---|---|---:|---|---|
| The page hid document scrolling and presented content as viewport-bound tabs. | `src/App.jsx`, `src/index.css` | High | Restore a single long page with section anchors and smooth scrolling. | Fixed |
| Dark gradients, glass cards, and the previous font hierarchy diverged from the reference. | `src/index.css`, `index.html` | High | Apply the light editorial palette, Newsreader and IBM Plex typography, thin rules, numbered sections, and restrained cards. | Fixed |
| Hero title, summary, metadata, and contact details were incomplete or inconsistent. | `src/components/Hero.jsx`, `src/data/portfolio.js`, `index.html` | High | Use the requested designation and contacts with the resume's summary; update SEO and social metadata. | Fixed |
| Unsupported client counts, ratings, delivery promises, and placeholder profile imagery appeared in the old hero and CTA. | Old `Hero.jsx`, `CTA.jsx`, profile components | High | Remove unverified claims and use the existing portrait with descriptive alt text. | Fixed |
| Project content was placeholder material with invented descriptions and stacks; required portfolios were missing. | `src/components/Projects.jsx` | High | Add the supplied SEO, development, and ERP project lists; show only provided links and verified scope. | Fixed; URL exceptions below |
| Skills and professional competencies were incomplete and inconsistently grouped. | `src/components/Skills.jsx`, `src/data/portfolio.js` | Medium | Add all six requested expertise groups and resume technologies. | Fixed |
| Education and certification information was incomplete or misspelled. | `src/components/Education.jsx`, `src/data/portfolio.js` | Medium | Show the BCA record and Oracle and ADCA certifications. | Fixed |
| Experience entries were missing and the PDF and Phase 4 brief conflict on dates, titles, locations, and employers. | `src/components/Experience.jsx`, `src/data/portfolio.js`, `public/Ashish_Resume.pdf` | High | Preserve supplied entries and verify conflicts against the source resume. | Implemented using the explicit Phase 4 list; source conflict remains unresolved |
| Contact data exposed details that were not requested and footer links used placeholders. | `src/components/Contact.jsx`, `src/components/Footer.jsx` | High | Show only the supplied professional contact channels and make actions real. | Fixed |
| There was no print-friendly resume view, and the existing PDF link was not clearly surfaced. | `src/components/ResumePrint.jsx`, `src/components/Hero.jsx`, `src/components/Contact.jsx` | Medium | Add a print-only resume and direct PDF download actions. | Implemented; download completed and print preview opened (3 pages) |
| Mobile navigation was unlabeled and section navigation lacked active state. | `src/components/Navbar.jsx`, `src/index.css` | High | Add an accessible expandable menu, active section indication, and keyboard-operable controls. | Fixed; menu open/close was checked; final mobile-width sweep incomplete |
| Dead modal and CTA actions remained in the old site. | Old `CTA.jsx`, `LeadModal.jsx`, `Sidebar.jsx` | Medium | Remove dead interactions and retain functional anchors, contact links, download, print, and theme control. | Fixed |
| Metadata identified the wrong role and omitted useful descriptions and structured profile data. | `index.html` | Medium | Update title, description, Open Graph/Twitter metadata, and Person schema. | Fixed |
| The project had unused animation/icon dependencies and vulnerable build dependencies. | `package.json`, `package-lock.json` | Medium | Remove unused packages and update the Vite toolchain within the same framework. | Fixed; Vite 7.3.8, plugin-react 5.2.0, `npm audit` reports 0 vulnerabilities |
| No verified articles/publications were supplied. | Content source | Low | Avoid inventing publications. | Omitted and documented as unavailable |
| One React warning was logged for an unsupported hero image prop. | `src/components/Hero.jsx` | Low | Remove the unsupported prop. | Fixed in source; final DevTools recheck was interrupted when the browser returned to the user's ChatGPT tab |
| External project links were not previously checked. | `src/data/portfolio.js` | Medium | Probe each supplied destination and record exceptions. | Checked; see URL verification below |

## Verification

- **Responsive review:** the final stylesheet defines breakpoints at 1220px, 1080px, 760px, 430px, and 370px. The local preview was visually inspected at 1280px. The layout rules collapse navigation, hero, dossiers, experience, capability grids, and essays on narrow screens. A full final pass at all requested widths (1440, 1280, 1024, 768, 390, 360) remains unverified because Chrome rejected further UI input after detecting concurrent user input.
- **Navigation and interactions:** section anchors and active state were reviewed; project category and selector changes updated the dossier; career details expanded and exposed role responsibilities; the full palette switched to dark and back; mobile Sections menu was previously opened and closed. Active navigation uses IntersectionObserver.
- **Local assets:** dev server returned HTTP 200 for `/`, `/Ashish_Resume.pdf` (278,677 bytes, `application/pdf`), and `/profile-img.jpeg` (`image/jpeg`).
- **Content counts:** 11 SEO projects, 8 development projects, 7 ERP references (the 4 named entries plus 3 additional resume references), 14 industry sectors, and 8 employers.
- **External project URLs:** HEAD requests returned 200 for all checked destinations except `www.actiontesa.com` (403 response) and `skillinventory.clavis.digital` (TLS certificate expired). Other URLs responded 200, including redirects to `www` where applicable. The exact supplied destinations remain in the portfolio. Unlimits and BookConnect have no URL because none was provided.
- **Production build:** `npm run build` passes with Vite 7.3.8.
- **Dependency audit:** `npm audit` and `npm audit --omit=dev` report 0 vulnerabilities.
- **Lint / TypeScript:** no lint script, TypeScript source files, or TypeScript configuration exists in this project, so these checks do not apply. No lint dependency was added.
- **Download / print:** Chrome confirmed the resume download completed. Print CV opened Chrome print preview with the print-only resume (3 pages); preview was cancelled without printing. The live console could not be rechecked after Chrome detected user input in the inspected window.

## Resume source discrepancy requiring confirmation

The portfolio currently follows the explicit Phase 4 employment list from the task. It differs from the supplied PDF in several places: the PDF shows Clavis as Frontend Developer from September 2021 to April 2025 (without a separate SEO Executive designation); Nippon Data System as an intern from April 2015 to April 2016; SKS Ispat in Noida through March 2018; and RNF from May 2016 to January 2017. The PDF does not list Markup Designs, iSearch Solution, or BlueNetVista. These differences cannot be reconciled from the supplied material alone. Confirm which record should be authoritative before treating the employment timeline as fully resume-verified.

## Content limits

The supplied materials do not include project-specific SEO metrics or detailed descriptions for every project, so none were fabricated. The PDF does not itemize responsibilities separately for the added Clavis SEO Executive designation, so no duties were guessed for it. Sofiya Jain's sector is marked unverified. The reference site's publications area has no verified content to populate.

## Reference-to-existing-project comparison (December 2026)

The reference was reviewed in the live site and against the supplied full-page screenshot. Its order is compact navigation; three-column identity, introduction, and schematic hero with metrics; four capability tiles; paired value proposition and competencies matrix; interactive two-pane case dossiers; paired career timeline and academic panel; two-column essays; compact footer. The implementation now follows this order with Ashish Sharma identity and project content.

| Reference element | Existing implementation | Severity | Required fix | Status |
|---|---|---:|---|---|
| Numbered nav: Blueprint, Case Dossiers, Career & Academics, Essays; Slate theme and Print CV | Nav points to Industries as item 04; no Essays anchor; theme labels Light/Dark; has both download and print links | High | Match labels/order and controls; retain a separately accessible PDF download in the print workflow/footer | Fixed |
| Three-column identity, intro/metrics, and interactive system schematic hero | Two-column title/copy and portrait; contact is below title; no metrics or schematic | High | Recompose hero in the reference proportions with Ashish identity, verified counts only, and a functional capability selector/details panel | Fixed |
| Four capability cards then paired value proposition/competencies matrix | Capability cards followed by a standalone six-card skills grid; headings duplicate section 01 | High | Match four-card and two-column composition while retaining all verified skills | Fixed |
| Two-pane dossier selector with selected dossier changing the detail pane | Three static project grids; each link/notes disclosure is independent | High | Implement category-aware selector and dynamic detail pane for every supplied SEO, development, and ERP reference | Fixed |
| One career section pairing expandable experience with academics/certifications | Experience and education are separate sections; timeline entries are always open and not expandable | High | Combine in a two-column section; add keyboard-operable career disclosures and preserve every listed role | Fixed |
| Two-column published essays area and actions | No essays section or publication records | High | Add the section and only real publication links; clearly label any supplied draft content as unpublished | Fixed |
| Footer identity, location, email, LinkedIn, Print CV | Footer has identity, location, LinkedIn and copyright only | Medium | Add working email and print/download actions; match reference alignment | Fixed |
| Continuous section order and responsive composition | Extra standalone Industries and Contact sections shift the reference order; existing breakpoints target earlier card grids | High | Integrate industries and contacts into reference sections; verify six required viewport widths after reflow | Structure fixed; final viewport sweep incomplete |
| Project/career control accessibility and active navigation | Native project notes work, but do not select a dossier; no career accordion; active nav omits Essays | Medium | Add selected state, `aria` state, keyboard support, accordion state, and scroll tracking for the four destinations | Fixed |

The comparison table records the implemented fixes. The source-date discrepancy and URL exceptions above remain unresolved and are called out in the final status.
