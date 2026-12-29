# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Marketing site for Online Taxation Ltd (a UK accounting and tax firm). Next.js 16 App Router, React 19, plain JavaScript (no TypeScript), Tailwind CSS v4. There is no database. The only server code is three API routes that email form submissions to the firm through the Gmail API.

## Commands

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
npm run start    # serve the production build
npm run lint     # eslint, flat config, eslint-config-next/core-web-vitals
npx eslint src/component/home/hero/Hero.jsx   # lint one file
```

No test runner is configured.

### Environment variables

Read only in `src/lib/mail/gmail.js`, from `.env` (gitignored):

- `OTL_CLIENT_ID`, `OTL_CLIENT_SECRET`, `OTL_REFRESH_TOKEN`: Google OAuth credentials for the mailbox that sends the enquiry emails. All three are required. The refresh token needs a scope that can send mail (`gmail.send`, or the full `https://mail.google.com/`).
- `OTL_MAIL_TO` (optional): where enquiries are delivered. Without it they go to the authorised mailbox itself, which is looked up through the Gmail profile endpoint. Set it when the token can send but cannot read the profile.
- `OTL_PUBSUB_TOPIC` and `OTL_REDIRECT_URI` are in `.env` but this site does not read them. They belong to the CRM that issued the token.

Restart the server after changing `.env`.

## Architecture

### Routing

Route folders are PascalCase and the URLs are case-sensitive: `/`, `/Pricing`, `/Service`, `/Services/[slug]`, `/AboutUs`, `/Contact`, `/WhoWeHelp/[slug]`.

`/Service` (singular) is the services index and `/Services/<slug>` (plural) is a service detail page. The navbar marks a link active with `pathname.startsWith(href)`, so "Services" highlights on both.

Every `src/app/**/page.js` is a thin server component that only composes section components. `layout.js` wraps all pages in the navbar, a `<main>`, the footer and the toast container.

The API routes are `POST /api/contact`, `/api/contacttwo` and `/api/getstarted` (lowercase). Each `route.js` is one line that hands the request to `handleEnquiry` with a form key.

### Components

`src/component/` (singular) is organised by page: `home`, `aboutUs`, `contact`, `pricing`, `service` (index page), `services` (detail page), `whoWeHelp`, plus `layout` and `shared`. Pages reuse sections from other pages' folders, for example `home/pricing/Pricing` on `/Pricing`, `home/information/Info` on `/AboutUs`, and `pricing/benefit/Benefit` on `/Service`.

The usual shape is `Section.jsx` → `Cards.jsx` (owns a `const data = [...]` array and maps over it) → `Card.jsx` (presentational). Static copy is hardcoded in the JSX or in those arrays.

### Data-driven detail pages

`Services/[slug]` and `WhoWeHelp/[slug]` render from two large content arrays:

- `src/component/tempData/servicePgData.js`: the 8 services
- `src/component/tempData/data.js`: the 6 audiences

Each page runs `generateStaticParams` over its array, finds the entry by `slug`, calls `notFound()` if there is none, and hands one sub-object of the entry to each section component. Entries are sparse: a section component returns `null` when its key is absent. To add a page, add an entry. To add a section, add a key, a component, and a line in `page.js`.

Things that are easy to get wrong:

- Key names are inconsistent and some are misspelled, and the components depend on the exact spelling: `stepbystep`, `introSection.Cards` (capital C) but `stepbystep.cards`, `headingagain` but `headingAgain`, `paragraphtwo` but `paragraphTwo`, `Panelty`, `QuizSection`, `ContactUsSection`, `advanDisvantages`. Copy the keys from an existing entry, and if you rename one, change the data and the component together.
- `whyUsSection`, `whyUsSectionTwo`, `whyUsAgain`, `howItWorksSection` and `whatWeDoSection` are arrays, but only element `[0]` is rendered.
- Two fields are required because their components do not guard: `ContactUsSection` on every service, and `image` on every audience.
- Slugs are repeated by hand outside the data files, so adding or renaming one means updating each list:
  - services: `home/service/Cards/Cards.jsx`, `service/Cards/Cards.jsx`, `layout/footer/components/Services.jsx`, and `SERVICE_OPTIONS` in `src/lib/formOptions.js` (the contact form dropdown, which the server also validates against)
  - audiences: `home/help/Card/Cards.jsx`, `layout/footer/components/ContactUS.jsx` (despite its name, this file holds the WhoWeHelp links)
- The navbar mega-menu (`layout/navbar/subComp/Pop.jsx`) is the only menu built from `servicePgData`. It reads `logo`, `title`, `paragraph1` and `slug` from each entry. It is a compact dropdown that must fit a laptop screen under the header: one row per service (a link to its page) and a short preview of the row that is pointed at. It opens on hover through CSS, and `navbar.jsx` hides it after one of its links is followed, until the pointer leaves.

### Forms and email

Three forms, each using react-hook-form, posting JSON with axios and reporting through `react-toastify` (`<Toaster />` is mounted in `layout.js`):

- `shared/form/QuoteForm.jsx` posts `{ name, company, companyTurnover, email }` to `/api/contact`. It is used in the home hero and inside the "Get a Quote" popup (`shared/button/ContactUsBtn.jsx`). It renders the fields only: the caller supplies the card around it. `variant="popup"` (used by the popup) shows the field labels, leaves out the figure and uses the red button; the hero keeps the default.
- `contact/postHero/form/Form.jsx` posts `{ fullname, companyName, email, serviceType, message }` to `/api/contacttwo`.
- `shared/form/GetStarted.jsx` posts `{ email, message }` to `/api/getstarted`.

`shared/form/formKit.jsx` holds what the three share: the input classes, the email rule, the honeypot field and `submitEnquiry`, which shows the toast and maps the `errors` object in the response back onto the fields.

On the server (`src/lib/mail/`):

- `forms.js` defines each form: its fields, limits, email subject and success message. `validateSubmission` is the real validation. The client rules only exist for quick feedback, so a new field or option has to be added in both places. Select values are checked against `src/lib/formOptions.js`, which the client forms import too.
- `handleEnquiry.js` is the shared handler: body size cap, honeypot (answers 200 without sending), validation (400 with `errors`), a limit of 5 sends per 10 minutes per IP address held in memory (429), then render and send. A send failure is logged as `[enquiry:<form>] ...` with the real reason and answered with a generic 502.
- `gmail.js` exchanges the refresh token for an access token (cached until it expires), builds the MIME message with `MailComposer` from nodemailer and posts it to the Gmail API with `fetch`. nodemailer only builds the message, it does not send it. The visitor's address goes in `Reply-To`.
- `src/emails/EnquiryEmail.jsx` is the React Email template (the `react-email` package, not the deprecated `@react-email/components`). `renderEnquiryEmail` returns the HTML and a hand-written plain-text version. The email uses Inter too: an `@font-face` in its `<Head>` for mail apps that load web fonts, and a font list that falls back to the device's own UI font for Gmail and Outlook, which do not.

To add a form: add an entry to `FORMS`, a one-line `route.js`, and a client form that calls `submitEnquiry`.

### Client and server components

Components are server components unless the file starts with `"use client"` (forms, popups, navbar, FAQ accordions, pricing toggle, testimonial switcher, Splide carousel).

Popups go through `shared/button/PopupButton.jsx`. It renders a plain button on the server and during hydration and only then the `reactjs-popup` modal, which avoids a hydration mismatch, and it sizes the panel to fit a phone screen. `ContactUsBtn` and `GetStartedNow` are thin wrappers around it. Use it for new popups rather than `Popup` directly. `closeClassName` recolours the close button when the top of the panel is dark. The open animation for all popups is in `globals.css` (`.popup-overlay`, `.popup-content`).

The navbar is a client component and imports `servicePgData`, so that whole file and its SVG imports are in the client bundle.

### Styling

- Tailwind v4 has no `tailwind.config`. Theme tokens are in `src/app/globals.css` under `@theme inline`.
- Brand colours are `custom-bg` (#1F3F66, navy) and `custom-text` (#CE4B55, red), used as `bg-custom-bg`, `text-custom-text` and so on.
- Use v4 class names: `bg-linear-to-r`, not `bg-gradient-to-r`.
- Sections share the horizontal padding `px-4 md:px-16 xl:px-44` and the background `bg-linear-to-r from-blue-50 via-blue-50 to-white`. Dark sections use `bg-custom-bg`.
- The Splide arrow and track overrides are global rules in `globals.css`. The track rule sets vertical padding only, because Splide sets the horizontal padding itself (the next-card peek on phones).
- Tailwind v4 no longer gives buttons `cursor: pointer`, so `globals.css` restores it for enabled buttons.
- Form inputs use `text-base` on phones (`inputClass` in `formKit.jsx`). Anything smaller than 16px makes iOS Safari zoom the page when the field is focused.
- Each page has one `h1` (its hero). Section headings are `h2`. The navbar mega-menu title is a `p` for that reason, since the menu is on every page.
- The font is Inter, loaded with `next/font/google` in `layout.js` (self-hosted at build time) and exposed as `--font-inter`, which `--font-sans` and `body` in `globals.css` use.
- Headings share two utilities defined in `globals.css`: `page-title` for the `h1` of the index pages and `section-title` for section `h2`s (and the smaller `h1` of the detail pages). They set size, weight and tracking only, so add the colour next to them: `text-custom-bg` on light sections, `text-white` on dark ones, `text-custom-text` for red.
- Sections are spaced with their own vertical padding, about `py-10 md:py-14`. Two sections with the same background sit next to each other, so a large padding on both shows up as an empty band.
- The footer's top spacing is padding on the `<footer>` itself. A margin on its first child collapses through the top edge and shows as a white strip above the footer.
- The pricing cards are a three-column grid from `lg`. The "Most Popular" banner on the middle card has a same-height spacer on the other two, so all three card bodies start on one line.

### Assets

Images are SVG or PNG files statically imported from `src/assets/`, which mirrors the page structure. `public/` only holds create-next-app leftovers. Both `<Image src={imported} />` and `<img src={imported.src} />` are in use, and the data-driven components accept either form with `x?.src || x`.

### Other notes

- `@/*` maps to `src/*` (`jsconfig.json`).
- React Compiler is enabled (`reactCompiler: true`), so manual `useMemo` and `useCallback` are unnecessary.
- In `home/pricing/subComponent/pricingconstants.js` the names are inverted: `monthlyPrice` and `annualPrice` are the prices charged, and `discountedMonthlyPrice` and `discountedAnnualPrice` are the struck-through original prices. Feature lists are cumulative by plan index.
- The firm's public email address is `CONTACT_EMAIL` in `src/lib/contact.js`. The "Email Us" button, the home and About info cards, the Contact page card and the mega-menu footer all read it from there. It is separate from `OTL_MAIL_TO`, which is where form enquiries are delivered.
- Still placeholders or inconsistent: the phone numbers (the home and About info cards show a different number from the Contact page card, and the mega-menu footer shows `1234 5678 90`), the footer social icons and the Terms and Privacy links (none of them link anywhere).
- `tempData/*.js` was pasted from a document and contains non-breaking spaces. Inside a heading they stop the text wrapping on phones, so replace them with normal spaces when adding copy.
- `@headlessui/react` is installed but not imported anywhere.
