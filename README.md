# pasticceriacastelnuovo-new

Redesign proposal (model website) for the **Pasticceria Castelnuovo**, Milan, for a university web communication exam. It is an unofficial student project, not affiliated with the business.

## How to view it
- Live page: https://beatricetomasin.github.io/castelnuovo-new/
- Locally: clone the repo and open `index.html`. No build step.

## Why a redesign
Baseline of the existing site (mobile / desktop), measured with PageSpeed Insights:

| Metric | Mobile | Desktop |
|---|---|---|
| Performance | 70 | 83 |
| Accessibility | 67 | 67 |
| Best practices | 69 | 73 |
| SEO | 100 | 100 |

W3C validator: 6 errors, 21 warnings. Targets for this version: 90+ performance, 95+ accessibility and best practices, SEO 100, 0 validation errors.

## Features
- Bootstrap 5 grid, navbar, cards and carousel, plus custom Flexbox/CSS (palette variables, scalloped hero edge, hover effects)
- JavaScript: cookie banner, A/B test on the hero button, "open now" badge, order form validation
- Mock-ups: order form and reviews (nothing is sent; reviews are placeholders). Social links are stubs.

## Structure
```
index.html
css/style.css
js/main.js
img/
presentation/presentation.qmd   (Reveal.js source, Quarto)
presentation/presentation.html  (Reveal.js slides)
README.md
```

## Credits
- [Bootstrap 5.3.3](https://getbootstrap.com/) and [Bootstrap Icons 1.11.3](https://icons.getbootstrap.com/), MIT licence, via jsDelivr
- [reveal.js 5.1.0](https://revealjs.com/), MIT licence, via jsDelivr (presentation)
- Fonts Playfair Display and Nunito Sans, [Google Fonts](https://fonts.google.com/), SIL Open Font Licence
- Business information (address, services, history) rewritten from the public website of the Pasticceria Castelnuovo
- Photos: none yet; add only with the owner's permission and credit them here

## To confirm with the owner
Sunday afternoon opening hours (the original site gives two different times) and whether the shop is closed on Mondays.
