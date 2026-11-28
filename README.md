
# Cozy Academic Website Template

A customizable academic website template built with Quarto, featuring a cozy study room design and a visual homepage editor.

**[Live Demo](https://xinhetian.github.io/academic-website-template/)**

## Features

- Illustrated homepage
- Visual homepage editor with live preview
- Research, Teaching, and CV pages
- Customizable profile and academic links
- Responsive layout
- Free hosting with GitHub Pages

## Getting Started

1. Install [Quarto](https://quarto.org/docs/get-started/).
2. Click **Use this template** to create your own repository.
3. Clone the repository and open it in VS Code.
4. Run the following command:

```bash
quarto preview
```

## Customization

Open `editor.html` through the local preview URL to customize your homepage. Export `homepage-content.js` and replace the original file to save your changes.

Other files can be edited directly:

| File | Content |
| --- | --- |
| `homepage-content.js` | Profile, biography, links, and updates |
| `_quarto.yml` | Website title and navigation |
| `Research.qmd` | Publications |
| `teaching.qmd` | Teaching experience |
| `CV.pdf` | Curriculum vitae |
| `home.css` | Homepage appearance |
| `styles.css` | Other page styles |
| `assets/images/` | Profile and background images |

## Deployment

To publish your website on GitHub Pages, run:

```bash
quarto publish gh-pages
```

In your repository settings, configure GitHub Pages to deploy from the `gh-pages` branch.

## Credits

Created by [Xinhe Tian](https://github.com/xinhetian).

If you find this template useful, consider giving it a star!
