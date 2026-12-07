# On the Go

_A simple white tee. Endless ways to make it yours._

On the Go is a clothing website designed to elevate a simple white T-shirt through practical and stylish outfit inspiration. The brand helps college students create confident, everyday looks using clothing and accessories they may already own.

Developed by Derline Cosmeus as an individual IS117 project at the New Jersey Institute of Technology.

## Explore the Project

- [Version A — Preferred Design](https://starlynn73.github.io/IS117007/)
- [Version B — Alternative Design](https://starlynn73.github.io/IS117007/version-b.html)
- [Research Notebook](https://starlynn73.github.io/IS117007/research/)
- [Project Record](docs/tshirt-record.md)

## Brand Identity

On the Go combines a green and cream color palette with a friendly, relaxed, and encouraging brand personality. Its purpose is to make everyday styling feel simple, approachable, and personal.

The primary audience is college students looking for outfit inspiration, particularly when getting ready to meet friends.

## Website Features

- Six outfit ideas with practical styling tips.
- Interactive outfit checklists.
- T-shirt size and quantity selection, with general fit guidance.
- Automatic price calculation and a shopping bag that persists across both storefronts in the same browser.
- Simulated checkout with email validation.
- Order history with saved references and totals.
- Responsive layouts for desktop and mobile devices.

## Design Approach

Both website versions share the same brand identity, product information, outfit guidance, and shopping functionality while exploring different visual approaches.

**Version A — Elegant Editorial**

Uses elegant serif typography and a relaxed editorial layout. This is my preferred design because it elevates the appearance of a simple white T-shirt while maintaining an approachable brand identity.

**Version B — Contemporary Fashion Campaign**

Leads with a wide outfit photograph and an offset green panel, using sans-serif typography and square controls.

## Technologies Used

- HTML5 and CSS3
- JavaScript
- Browser localStorage
- Node.js
- Playwright
- Git and GitHub
- GitHub Pages

## Local Development

Clone the repository and install the dependencies:

```bash
git clone https://github.com/Starlynn73/IS117007.git
cd IS117007
npm ci
npm run dev
```

Open <http://127.0.0.1:5173> in your browser.

Requires Node.js 22.16+ within the 22 LTS release, or Node.js 24+.

## Documentation and Testing

The project follows four stages, with Improve recorded in Build.

- [Research](docs/research.md)
- [Plan](docs/plan.md)
- [Build and Improve](docs/build.md)
- [Project Record Index](docs/tshirt-record.md)
- [Project Specifications](SPEC.md)
- [Learning Record](LEARNING.md)
- [GitHub Issues](https://github.com/Starlynn73/IS117007/issues)

To run the project's automated checks:

```bash
npm run setup:browser
npm run check
```

Testing covers storefront functionality, input validation, bag and order persistence, and accessibility.

## Project Notice

On the Go is an academic demonstration. No real purchases, payments, or deliveries take place. Both storefronts include fictional contact, delivery, and return information. Completed demo orders are stored locally in the browser, and email addresses are not retained in saved order records. Outfit imagery is AI-generated for styling inspiration.

## Acknowledgments

Developed using the [IS117 Brand Studio starter template](https://github.com/kaw393939/is117-brand-studio). [Original instructor instructions](docs/original-template-readme.md) and academic documentation are preserved in the repository.
