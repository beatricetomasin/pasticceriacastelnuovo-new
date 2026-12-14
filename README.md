# pasticceriacastelnuovo-new

A redesign proposal (model website) for the **Pasticceria Castelnuovo**, a family-run bakery in Milan, created for a university web communication exam.

> **Disclaimer:** this is an unofficial student project. It is not the official website of the Pasticceria Castelnuovo and is not affiliated with the business.

## How to view it
- **Live page:** [https://beatricetomasin.github.io/pasticceriacastelnuovo-new/](https://beatricetomasin.github.io/pasticceriacastelnuovo-new/)
- **Presentation:** [https://beatricetomasin.github.io/pasticceriacastelnuovo-new/presentation/presentation.html](https://beatricetomasin.github.io/pasticceriacastelnuovo-new/presentation/presentation.html)
- **Locally:** clone the repository and open `index.html` in a browser.

## Why a redesign
The existing website (pasticceriacastelnuovo.it) was last edited in 2017 and has accessibility, performance and markup problems. Baseline measured with Google PageSpeed Insights and the W3C Markup Validator:

| Metric | Before (mobile) | Before (desktop) | After (mobile) | After (desktop) |
|---|---|---|---|---|
| Performance | 70 | 83 | 72 | 97 |
| Accessibility | 67 | 67 | 100 | 100 |
| Best practices | 69 | 73 | 100 | 100 |
| SEO | 100 | 100 | 100 | 100 |

W3C validator: **6 errors and 21 warnings** before; **no warnings or errors** after.

## Features
- Responsive, mobile-first layout with the Bootstrap 5 grid, navbar and cards, plus custom Flexbox and CSS
- Classic cream, cocoa and peach palette ("Fior di Pesco") with a scalloped hero edge, hover effects and a reduced-motion fallback
- Sections: history, services, cake carousel (6 specialities), customer reviews carousel, order form, contact details, opening hours and takeaway hours
- JavaScript:
  - cookie consent banner (choice stored in a cookie)
  - A/B test on the hero button (two wordings and targets, variant stored in a cookie after consent)
  - "open now" badge calculated from the opening hours
  - order form with validation and a minimum pickup date
- Accessibility: skip link, labelled controls and carousels, alt text on images, visible focus outlines
- Mock-ups: the order form sends nothing; the WhatsApp and YouTube links are stubs

## Technologies
HTML5, CSS3 (custom properties, Flexbox), Bootstrap 5.3.3, Bootstrap Icons 1.11.3, vanilla JavaScript, Google Fonts, GitHub Pages. No CMS and no build tools.

## Project structure
```
index.html
mystyle.css
main.js
imgs/                           photos used on the page
presentation/
  presentation.qmd              Reveal.js source (Quarto)
  presentation.html             Reveal.js slides
README.md
```

## Credits and acknowledgements
- [Bootstrap 5.3.3](https://getbootstrap.com/) and [Bootstrap Icons 1.11.3](https://icons.getbootstrap.com/), MIT licence, loaded from jsDelivr
- Fonts [Playfair Display](https://fonts.google.com/specimen/Playfair+Display) and [Nunito Sans](https://fonts.google.com/specimen/Nunito+Sans), SIL Open Font Licence, via Google Fonts
- [reveal.js 5.1.0](https://revealjs.com/), MIT licence, loaded from jsDelivr
- Business information (history, address, services, hours, contacts) comes from the public website of the Pasticceria Castelnuovo
- Photos in `imgs/`: from the public website of Pasticceria Castelnuovo
- Customer reviews: invented by the author
- Social links point to the business's public Instagram, Facebook and Tripadvisor pages
- All content, trademarks and photographs remain the property of the Pasticceria Castelnuovo

## AI use declaration
I used two AI tools, Claude (Anthropic), and Google Gemini as a learning and review aid during this project.

- **What for:** brainstorming the visual direction (colour palette, typography, layout), reviewing my HTML, CSS and JavaScript for errors and accessibility issues.
- **Which parts of the project:** HTML structure, CSS, JavaScript.
- **What I did myself:** I wrote and edited all the code and text of the site.

## Author
Beatrice Tomasin – web communication exam project.
