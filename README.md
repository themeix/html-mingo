<h1 align="center">Mingo — Responsive Blog HTML Template</h1>

<p align="center">
  <a href="https://themeix.com/livedemo/?theme=html-mingo"><strong>Live Demo</strong></a> · <a href="https://themeix.com/product/mingo-responsive-blog-site-template/"><strong>Product Page</strong></a> · <a href="DOCUMENTATION.md"><strong>Documentation</strong></a> · <a href="https://themeix.com/product/category/html-templates/"><strong>More Templates</strong></a>
</p>

<p align="center">
  <img alt="Free" src="https://img.shields.io/badge/price-FREE-22c55e?style=flat-square">
  <img alt="CSS" src="https://img.shields.io/badge/CSS-Bootstrap%205%20%2B%20SCSS-0f172a?style=flat-square">
  <img alt="Responsive" src="https://img.shields.io/badge/responsive-yes-3b82f6?style=flat-square">
</p>

<p align="center">
  <a href="https://themeix.com/livedemo/?theme=html-mingo"><img src=".github/preview.webp" alt="Mingo preview" width="100%"></a>
</p>

Mingo is a clean, minimal HTML5 blog and magazine template for bloggers, writers and publishers. Built on Bootstrap 5 with a modular SCSS architecture and a Gulp 4 build system.

**100% free** for personal and commercial projects, from [Themeix](https://themeix.com).

## ✨ Features

- 4 homepage variations
- 2 post layouts (full width and right sidebar)
- Category, tag, author and authors pages
- Working contact form (PHP + reCAPTCHA)
- Bootstrap 5 grid, mobile-first
- Modular SCSS, compiled and minified by Gulp
- Retina-ready, accessible markup with SEO meta tags
- Preloader and smooth animations

## 📄 Pages

| Group | Files |
|---|---|
| Home | index.html, index-v2.html, index-v3.html, index-v4.html |
| Posts | blog-details.html, blog-details-right-sidebar.html |
| Archive | category.html, tag.html, tags.html, author.html, authors.html |
| Other | about.html, contact.html, 404.html |

## 🧰 Tech stack

| | |
|---|---|
| CSS | Bootstrap 5 + SCSS |
| JavaScript | jQuery |
| Build | Gulp 4, Sass, Browser-Sync |

## 🚀 Quick start

No build needed to look around: open `index.html` in your browser.

To customize, you need [Node.js](https://nodejs.org/) 18 or newer:

```bash
git clone https://github.com/themeix/html-mingo.git
cd html-mingo
npm install
npm start
```

| Command | What it does |
|---|---|
| `npm install` | Install dependencies |
| `npm start` | Compile SCSS and open a live-reload server |
| `npm run build` | Production build |
| `npm run zip` | Create a zip in `dist/` |

## 📁 Folder structure

```
├── assets/
│   ├── css/
│   ├── fonts/
│   ├── images/
│   ├── js/
│   └── scss/        # edit styles here
├── contact.php      # contact form handler
├── *.html           # 14 pages
├── gulpfile.js
└── package.json
```

## 🎨 Customization

Edit styles in `assets/scss/`; Gulp compiles them to `assets/css/`. For the contact form, add your own reCAPTCHA keys in `contact.php` and `contact.html`. Full guide: [DOCUMENTATION.md](DOCUMENTATION.md).

## 🌐 Browser support

Latest Chrome, Firefox, Safari and Edge, on desktop and mobile.

## 📝 License

Free to use in personal and commercial projects, for yourself or your clients. Please don't resell or redistribute this template as-is, or as part of another template or theme.

Images in the demo are for preview only; replace them with your own before going live.

## 💬 Support & more

- Found a bug? [Open an issue](https://github.com/themeix/html-mingo/issues).
- Need help or a custom version? [Contact Themeix](https://themeix.com/contact/).
- Want an Astro, Ghost or Jekyll site? See [all Themeix themes](https://themeix.com/product/).

---

<p align="center">Made with ❤️ by <a href="https://themeix.com">Themeix</a>. If this template helps you, a ⭐ on GitHub means a lot.</p>
