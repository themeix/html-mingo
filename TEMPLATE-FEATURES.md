# Mingo - Responsive HTML5 Blog Site Template

## Template Overview

Mingo is a modern, professional, and fully responsive HTML5 blog site template designed with a clean and minimalist aesthetic. Built with Bootstrap 5 and powered by a robust Gulp 4 build system, Mingo offers developers a solid foundation for creating beautiful blog websites with multiple layout variations and extensive customization options.

---

## Key Features

### 🎨 Design & Layout

**4 Homepage Variations**
- **Home V1** ([`index.html`](index.html:1)) - Classic grid layout with blog posts
- **Home V2** ([`index-v2.html`](index-v2.html:1)) - Featured carousel slider with grid layout
- **Home V3** ([`index-v3.html`](index-v3.html:1)) - Hero section with title and description
- **Home V4** ([`index-v4.html`](index-v4.html:1)) - Alternative layout variation

**Responsive Design**
- Mobile-first approach
- Fully responsive across all devices (mobile, tablet, desktop)
- Bootstrap 5 grid system
- Adaptive navigation menu

**Clean & Professional UI**
- Minimalist design aesthetic
- Modern typography
- Smooth animations with AOS (Animate On Scroll)
- Preloader animation for enhanced user experience
- High-quality placeholder images included

### 🛠️ Build System & Development Tools

**Gulp 4 Build System**
- Automated SCSS compilation to CSS
- JavaScript bundling and minification
- Vendor CSS/JS bundling
- Auto-prefixing for cross-browser compatibility
- File watching for development
- BrowserSync for live reloading
- Production build optimization

**Development Scripts**
- `npm run serve` - Start development server with hot reload
- `npm run build` - Compile all assets
- `npm run watch` - Watch for file changes
- `npm run clean` - Clean build directories
- `npm run dev` - Create production and development zip files

### 🎯 Page Templates

**Core Pages**
- **Homepage** - Multiple variations with different layouts
- **About Page** ([`about.html`](about.html:1)) - Company/team information
- **Contact Page** ([`contact.html`](contact.html:1)) - Contact form with validation
- **404 Error Page** ([`404.html`](404.html:1)) - Custom error page

**Blog Pages**
- **Blog Details V1** ([`blog-details.html`](blog-details.html:1)) - Single post layout
- **Blog Details V2** ([`blog-details-right-sidebar.html`](blog-details-right-sidebar.html:1)) - Single post with right sidebar
- **Authors Page** ([`authors.html`](authors.html:1)) - Author profiles and listings
- **Author Page** ([`author.html`](author.html:1)) - Individual author profile

**Content Organization**
- **Tags Page** ([`tags.html`](tags.html:1)) - All tags listing
- **Tag Page** ([`tag.html`](tag.html:1)) - Posts by specific tag
- **Category Page** ([`category.html`](category.html:1)) - Posts by category

### 💅 SCSS Architecture (7-1 Pattern)

**Modular Structure**
```
assets/scss/
├── abstracts/          # Variables, mixins, functions, placeholders
├── base/              # Reset, typography, utilities, fonts
├── components/        # Buttons, cards, forms, navigation, social
├── layout/            # Header, footer, sections
├── pages/             # Contact, author, blog, error-page
└── vendors/           # Vendor library overrides
```

**Customization Features**
- Global variables for colors, fonts, spacing
- Reusable mixins for common patterns
- Custom functions for calculations
- Placeholder selectors for optimization
- Media query breakpoints
- Easy theme customization

### 🧩 Components & Features

**Blog Post Types**
- **Image Posts** - Featured image with overlay
- **Video Posts** - Video content with play icon
- **Link Posts** - External link posts with share icon
- Post metadata (tags, read time)
- Post thumbnails and featured images

**Navigation**
- Responsive mobile menu
- Multi-level dropdown menus
- Search functionality
- Slimmenu integration
- Smooth scroll navigation

**Interactive Elements**
- Owl Carousel sliders
- Lightbox image gallery
- Isotope filtering
- AOS scroll animations
- Preloader animation
- Load more button with spinner
- Social media icons

**Footer Widgets**
- Popular posts section
- Tags cloud
- Useful links
- Copyright section
- Responsive layout

### 📱 Responsive Features

**Breakpoints**
- Mobile: < 576px
- Tablet: 576px - 991px
- Desktop: ≥ 992px

**Mobile Optimizations**
- Hamburger menu for navigation
- Touch-friendly interface
- Optimized images
- Readable font sizes
- Stacked layouts

### 🔧 Technical Features

**HTML5 & Semantic Markup**
- Clean, well-structured HTML
- SEO-friendly code
- Semantic elements
- Accessible markup
- Meta tags for SEO

**CSS Framework**
- Bootstrap 5.3.3
- Custom SCSS architecture
- Autoprefixer support
- Minified production CSS
- Vendor CSS bundling

**JavaScript Libraries**
- jQuery
- Bootstrap 5 Bundle
- Owl Carousel 2
- AOS (Animate On Scroll)
- Lightbox
- Isotope
- FontAwesome 5
- Responsive Menu

**Form Handling**
- Contact form with PHP backend ([`contact.php`](contact.php:1))
- Google reCAPTCHA support
- Form validation
- Email configuration

### 🚀 Performance & Optimization

**Optimization Features**
- Minified CSS and JavaScript
- Concatenated vendor files
- Image optimization ready
- Gzip compression support
- CDN-ready structure
- Lazy loading support

**Build Optimization**
- Production build task
- Automated minification
- File size reporting
- Clean build process
- Zip file generation

### 🎨 Customization Options

**Easy to Customize**
- Color scheme via SCSS variables
- Typography settings
- Logo replacement
- Menu configuration
- Footer widgets
- Social media links
- Contact form settings

**Brand Integration**
- Custom logo support
- Favicon customization
- Color scheme changes
- Font family selection
- Custom CSS support

### 📄 Documentation

**Comprehensive Documentation**
- Installation guide
- Setup instructions
- Build system explanation
- SCSS customization guide
- HTML structure reference
- JavaScript configuration
- Production build guide
- Troubleshooting section
- Best practices

### 🔒 Browser Compatibility

**Supported Browsers**
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Opera (latest)
- Mobile browsers

### 📦 Package Information

**Version**: 2.1.0  
**License**: MIT  
**Author**: Themeix  
**Website**: https://themeix.com  
**Support**: support@themeix.com

**Dependencies**
- Node.js (v14 or higher)
- npm (comes with Node.js)
- Gulp 4.0.2
- Sass 1.77.0
- Bootstrap 5.3.3

---

## Template Use Cases

### Perfect For
- Personal blogs
- Professional blog websites
- Online magazines
- News websites
- Content publishing platforms
- Portfolio blogs
- Company blogs
- Lifestyle blogs
- Travel blogs
- Food blogs
- Tech blogs

### Ideal For Developers Who Want
- Quick project setup
- Clean, maintainable code
- Modern build system
- Multiple layout options
- Easy customization
- Production-ready output
- Comprehensive documentation

---

## Getting Started

### Quick Start
```bash
# Install dependencies
npm install

# Start development server
npm run serve

# Build for production
npm run build

# Create production zip
npm run dev
```

### File Structure
- HTML files in root directory
- Assets in [`assets/`](assets/) folder
- SCSS source in [`assets/scss/`](assets/scss/)
- Compiled CSS in [`assets/css/`](assets/css/)
- JavaScript in [`assets/js/`](assets/js/)
- Images in [`assets/images/`](assets/images/)
- Fonts in [`assets/fonts/`](assets/fonts/)

---

## Support & Resources

**Documentation**: See [`DOCUMENTATION.md`](DOCUMENTATION.md:1) for complete setup and customization guide  
**Repository**: https://github.com/themeix/gulp-quickstart-pack  
**Issues**: https://github.com/themeix/gulp-quickstart-pack/issues  
**Bootstrap Docs**: https://getbootstrap.com/docs/5.3/  
**Gulp Docs**: https://gulpjs.com/  
**Sass Docs**: https://sass-lang.com/documentation

---

## Summary

Mingo is a comprehensive, feature-rich HTML5 blog template that combines modern design principles with powerful development tools. With its multiple homepage variations, modular SCSS architecture, Gulp 4 build system, and extensive customization options, Mingo provides developers with everything needed to create professional, responsive blog websites quickly and efficiently.

The template's clean code structure, comprehensive documentation, and production-ready build process make it an ideal choice for both beginners and experienced developers looking to launch a blog website with minimal setup time and maximum flexibility.
