# Garden Route Explorer – Tourism Website

A responsive, multi-page tourism website for **Garden Route Explorer**, a (fictional) tour company based in Knysna, South Africa. Visitors can browse Garden Route destinations, filter and compare tours, check the best season to visit, get an instant tour price and send a booking request.

| | |
|---|---|
| **Author** | Zanele Mbhele |
| **Live website** | https://zanelerester.github.io/Garden-Route-Explorer/ |
| **Repository** | https://github.com/zanelerester/Garden-Route-Explorer |
| **Built with** | HTML5, CSS3 and vanilla JavaScript (no frameworks) |

## Pages

| Page | File | What it does |
|---|---|---|
| Home | `index.html` | Illustrated hero, animated stats, top-rated tours (loaded with JS), season planner, testimonials and call to action |
| Destinations | `destinations.html` | All tours rendered from a JavaScript array, with live search, category filter chips, sorting and a details pop-up |
| Book a Tour | `booking.html` | Booking form with a live price summary (child pricing, extras and a 10% group discount) and full validation |
| Contact | `contact.html` | Contact form with validation and a character counter, office details and an FAQ accordion |
| 404 | `404.html` | Friendly "page not found" page for GitHub Pages |

## JavaScript features

- **Dynamic content** – all destinations live in one `DESTINATIONS` array in `script.js` and are rendered on the home and destinations pages.
- **Search, filter and sort** – live text search, category chips (Coast, Forest, Mountains, Towns) and sorting by rating, price or name, with a results count. Filters can be linked to, e.g. `destinations.html?type=coast`.
- **Modal pop-up** – destination details with highlights and a "Book this tour" button that pre-selects the tour on the booking page (`booking.html?tour=knysna`). Closes with the × button, a click outside or the Escape key.
- **Live price calculator** – adults pay full price, children half price, extras are per person and groups of 6+ get 10% off.
- **Form validation** – required fields, name pattern, email format, South African phone numbers, guest limits, and a date between 2 days and 12 months ahead. Errors show under each field and focus moves to the first error.
- **Season planner** – picks the current season automatically and shows weather and travel tips.
- **Other** – mobile hamburger menu, FAQ accordion, animated counters, scroll-reveal animations, toast messages and a newsletter form. Animations respect `prefers-reduced-motion`.

## SEO, accessibility and security

- Unique `<title>`, meta description, keywords, canonical URL and Open Graph tags on every page, plus `robots.txt` and `sitemap.xml`.
- One `<h1>` per page, semantic landmarks, a skip link, ARIA labels on the menu, modal, accordion and live regions.
- Content Security Policy and referrer policy meta tags; user input is written with `textContent`, never `innerHTML`; external links use `rel="noopener noreferrer"`.

## Project structure

```
├── index.html
├── destinations.html
├── booking.html
├── contact.html
├── 404.html
├── style.css
├── script.js
├── favicon.svg
├── robots.txt
├── sitemap.xml
└── README.md
```

## Running locally

Open `index.html` in a browser, or run `npx serve .` in the project folder.

## Deployment

Published with GitHub Pages: **Settings → Pages → Deploy from a branch → `main` / root**.

## Changelog

- **11 December 2026** – First version: five pages, stylesheet, JavaScript features, SEO files and README.

## Credits

- Fonts: Merriweather and Nunito Sans from [Google Fonts](https://fonts.google.com/).
- Illustrations are drawn with inline SVG and CSS gradients; icons are standard emoji.
- Company, prices and testimonials are fictional and for demonstration only.
