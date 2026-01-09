# Mingo Responsive Blog Site Template - Complete Documentation

## Table of Contents
1. [Introduction](#introduction)
2. [Installation & Setup](#installation--setup)
3. [Project Structure](#project-structure)
4. [Gulp Build System](#gulp-build-system)
5. [CSS & SCSS Customization](#css--scss-customization)
6. [HTML Template Structure](#html-template-structure)
7. [Updating Section Content](#updating-section-content)
8. [JavaScript Customization](#javascript-customization)
9. [Generating Production Build](#generating-production-build)
10. [Template Variations](#template-variations)
11. [Common Customizations](#common-customizations)
12. [Troubleshooting](#troubleshooting)

---

## Introduction

Mingo is a modern, responsive HTML5 blog site template designed with a clean and professional layout. It features multiple homepage variations, a robust Gulp build system, and a well-organized SCSS architecture for easy customization.

### Key Features
- **4 Homepage Variations**: Home V1, V2, V3, and V4
- **Responsive Design**: Mobile-first approach with Bootstrap 5
- **Modern Build System**: Gulp 4 with automated tasks
- **SCSS Architecture**: Modular and maintainable CSS
- **SEO Optimized**: Clean HTML structure
- **Cross-browser Compatible**: Works on all modern browsers
- **Lightweight**: Optimized for performance

---

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm (comes with Node.js)

### Step-by-Step Installation

1. **Extract the Template**
   ```bash
   # Navigate to your project directory
   cd /path/to/your/projects
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Start Development Server**
   ```bash
   npm run serve
   # or
   gulp serve
   ```

   This will:
   - Compile SCSS files
   - Bundle JavaScript files
   - Start a local server at `http://localhost:3000`
   - Watch for file changes and auto-reload

---

## Project Structure

```
html-mingo/
├── assets/
│   ├── css/                 # Compiled CSS files
│   │   ├── app.min.css     # Main bundled CSS
│   │   ├── vendors.min.css # Vendor CSS bundle
│   │   └── style.min.css   # Custom styles
│   ├── js/                  # JavaScript files
│   │   ├── app.js          # Custom JavaScript
│   │   ├── vendors.min.js  # Vendor JS bundle
│   │   └── build.min.js    # Complete JS bundle
│   ├── images/             # Image assets
│   ├── fonts/              # Font files
│   └── scss/               # SCSS source files
│       ├── abstracts/      # Variables, mixins, functions
│       ├── base/           # Base styles (reset, typography)
│       ├── components/      # Reusable components
│       ├── layout/         # Layout sections
│       ├── pages/          # Page-specific styles
│       └── vendors/        # Vendor overrides
├── dist/                   # Production build output
│   └── production/         # Production-ready files
├── gulpfile.js            # Gulp build configuration
├── package.json           # Project dependencies
├── index.html            # Homepage V1
├── index-v2.html         # Homepage V2
├── index-v3.html         # Homepage V3
├── index-v4.html         # Homepage V4
├── about.html            # About page
├── contact.html          # Contact page
├── blog-details.html     # Blog details V1
├── blog-details-right-sidebar.html  # Blog details V2
├── authors.html          # Authors page
├── tags.html             # Tags page
├── category.html         # Category page
├── tag.html              # Tag page
└── 404.html              # 404 error page
```

---

## Gulp Build System

The template uses Gulp 4 for automated build tasks. The [`gulpfile.js`](gulpfile.js) has been refactored to follow industry standards with better maintainability.

### Available Gulp Tasks

#### Development Tasks

**`gulp build`** or **`npm run build`**
- Compiles SCSS to CSS
- Minifies CSS
- Bundles and minifies JavaScript
- Creates vendor bundles
- Output: Development-ready assets in `assets/css/` and `assets/js/`

**`gulp serve`** or **`npm run serve`**
- Starts development server with BrowserSync
- Watches SCSS, JS, and HTML files
- Auto-reloads browser on changes
- Runs on `http://localhost:3000`

**`gulp watch`** or **`npm run watch`**
- Watches for file changes
- Rebuilds assets on change
- No server (for CI/CD environments)

#### Production Tasks

**`gulp build:production`**
- Cleans production directory
- Builds all assets
- Copies all files to `dist/production/`
- Creates production-ready structure

**`gulp production`** or **`npm run dev`**
- Complete production build
- Creates production zip file: `production-html-mingo.zip`
- Creates development zip file: `dev-html-mingo.zip`

**`gulp clean`** or **`npm run clean`**
- Removes all files in `dist/` directory

#### Individual Tasks

**CSS Tasks:**
- `gulp styles:compile` - Compile SCSS to CSS
- `gulp styles:vendors` - Bundle vendor CSS
- `gulp styles:bundle` - Create main CSS bundle

**JavaScript Tasks:**
- `gulp scripts:vendors` - Bundle vendor JavaScript
- `gulp scripts:custom` - Bundle custom JavaScript with linting

**Copy Tasks:**
- `gulp copy:css` - Copy CSS to production
- `gulp copy:js` - Copy JavaScript to production
- `gulp copy:images` - Copy images to production
- `gulp copy:fonts` - Copy fonts to production
- `gulp copy:html` - Copy HTML and PHP to production

### Gulp Configuration

The build system is configured in [`gulpfile.js`](gulpfile.js). Key configuration sections:

```javascript
const config = {
    fileName: 'html-mingo.zip',
    paths: {
        src: {
            scss: './assets/scss/**/*.scss',
            scssMain: './assets/scss/*.scss',
            css: './assets/css',
            js: './assets/js',
            html: './*.html',
            images: './assets/images/**/*',
            fonts: './assets/fonts/**/*',
            php: './*.php',
            dist: './dist/production'
        },
        dist: {
            root: './dist/production',
            css: './dist/production/assets/css',
            js: './dist/production/assets/js',
            images: './dist/production/assets/images',
            fonts: './dist/production/assets/fonts'
        }
    },
    vendorCss: [
        './assets/css/bootstrap.min.css',
        './assets/css/responsive-menu.css',
        './assets/css/lightbox.min.css',
        './assets/css/fontawesome-all.min.css',
        './assets/css/owl.carousel.min.css',
        './assets/css/aos.css'
    ],
    vendorJs: [
        './assets/js/jquery.js',
        './assets/js/bootstrap.bundle.min.js',
        './assets/js/responsive-menu.js',
        './assets/js/jquery.scrollUp.min.js',
        './assets/js/lightbox.min.js',
        './assets/js/fontawesome.min.js',
        './assets/js/isotope.pkgd.min.js',
        './assets/js/aos.js',
        './assets/js/owl.carousel.min.js'
    ],
    customJs: [
        './assets/js/app.js'
    ],
    browserslist: [
        'last 2 versions',
        '> 1%',
        'not dead'
    ]
};
```

### Adding New Vendor Files

To add new vendor CSS or JavaScript files:

1. **Add CSS vendor files:**
   ```javascript
   vendorCss: [
       // ... existing files
       './assets/css/your-new-vendor.css'
   ]
   ```

2. **Add JS vendor files:**
   ```javascript
   vendorJs: [
       // ... existing files
       './assets/js/your-new-vendor.js'
   ]
   ```

3. **Place files in appropriate directories:**
   - CSS: `assets/css/`
   - JS: `assets/js/`

4. **Rebuild:**
   ```bash
   gulp build
   ```

---

## CSS & SCSS Customization

The template uses a modular SCSS architecture following the 7-1 pattern.

### SCSS File Structure

```
assets/scss/
├── abstracts/
│   ├── _variables.scss    # Global variables (colors, fonts, spacing)
│   ├── _mixins.scss       # Reusable mixins
│   ├── _functions.scss    # Custom functions
│   └── _placeholders.scss # Placeholder selectors
├── base/
│   ├── _reset.scss        # CSS reset
│   ├── _typography.scss   # Typography styles
│   ├── _utilities.scss    # Utility classes
│   ├── fonts.scss         # Font imports
│   ├── media_query.scss   # Media query breakpoints
│   ├── prefix.scss        # CSS prefixes
│   └── variable.scss      # Additional variables
├── components/
│   ├── _buttons.scss      # Button styles
│   ├── _cards.scss        # Card components
│   ├── _forms.scss        # Form elements
│   ├── _navigation.scss  # Navigation menus
│   └── _social.scss       # Social media icons
├── layout/
│   ├── _header.scss       # Header styles
│   ├── _footer.scss       # Footer styles
│   └── _sections.scss     # General sections
├── pages/
│   ├── _contact.scss      # Contact page
│   ├── _author.scss       # Author page
│   ├── _blog.scss         # Blog pages
│   └── _error-page.scss   # 404 page
├── vendors/
│   └── _overrides.scss    # Vendor library overrides
├── main.scss              # Main entry point
└── style.scss             # Alternative entry point
```

### Customizing Colors

Edit [`assets/scss/abstracts/_variables.scss`](assets/scss/abstracts/_variables.scss):

```scss
// Primary Colors
$primary-color: #007bff;
$secondary-color: #6c757d;

// Text Colors
$text-color: #333;
$text-light: #666;
$text-muted: #999;

// Background Colors
$bg-light: #f8f9fa;
$bg-dark: #343a40;

// Spacing
$spacing-xs: 0.5rem;
$spacing-sm: 1rem;
$spacing-md: 1.5rem;
$spacing-lg: 2rem;
$spacing-xl: 3rem;
```

### Customizing Typography

Edit [`assets/scss/base/_typography.scss`](assets/scss/base/_typography.scss):

```scss
// Font Families
$font-family-base: 'Helvetica Neue', Arial, sans-serif;
$font-family-heading: 'Georgia', serif;

// Font Sizes
$font-size-base: 16px;
$font-size-large: 18px;
$font-size-small: 14px;

// Headings
$heading-font-family: $font-family-heading;
$heading-font-weight: 700;
$heading-line-height: 1.2;
```

### Adding Custom Styles

1. **For component styles**, add to [`assets/scss/components/`](assets/scss/components/):
   ```scss
   // assets/scss/components/_my-component.scss
   .my-component {
       padding: $spacing-md;
       background: $bg-light;
       border-radius: 4px;
   }
   ```

2. **Import in main SCSS file** ([`assets/scss/main.scss`](assets/scss/main.scss)):
   ```scss
   @import 'components/my-component';
   ```

3. **Recompile CSS**:
   ```bash
   gulp build
   ```

### Media Queries

Use the media query breakpoints from [`assets/scss/base/media_query.scss`](assets/scss/base/media_query.scss):

```scss
// Mobile
@media (max-width: 575px) {
    .my-element {
        font-size: 14px;
    }
}

// Tablet
@media (min-width: 576px) and (max-width: 991px) {
    .my-element {
        font-size: 16px;
    }
}

// Desktop
@media (min-width: 992px) {
    .my-element {
        font-size: 18px;
    }
}
```

---

## HTML Template Structure

### Basic HTML Structure

All HTML files follow a consistent structure:

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Mingo - Responsive HTML5 Blog Site Template</title>
    <link rel="shortcut icon" type="image/ico" href="assets/images/favicon.ico">
    <!-- CSS -->
    <link rel="stylesheet" href="assets/css/app.min.css">
</head>
<body>
    <!-- Preloader -->
    <div class="preloader-wrapper">...</div>
    
    <!-- Header -->
    <header class="themeix-header clearfix">...</header>
    
    <!-- Main Content -->
    <main class="main-content-area section-pb">
        <div class="container">
            <!-- Page Content -->
        </div>
    </main>
    
    <!-- Footer -->
    <footer class="footer-area section-pt">...</footer>
    
    <!-- JavaScript -->
    <script src="assets/js/build.min.js"></script>
</body>
</html>
```

### Header Structure

The header ([`index.html:38-80`](index.html:38)) contains:

```html
<header class="themeix-header clearfix">
    <div class="container">
        <div class="row">
            <div class="col-lg-9">
                <!-- Logo -->
                <div class="themeix-logo float-start">
                    <a class="themeix-brand" href="index.html">
                        <img src="assets/images/logo.png" alt="Header Logo">
                    </a>
                </div>
                
                <!-- Navigation -->
                <div class="header-container highlight">
                    <nav class="themeix-menu float-start">
                        <ul id="navigation-menu" class="slimmenu">
                            <!-- Menu Items -->
                        </ul>
                    </nav>
                </div>
            </div>
            
            <!-- Search -->
            <div class="col-lg-3">
                <form action="/search" id="search-form" method="get" target="_top">
                    <input id="search-text" name="q" placeholder="Search Here" type="text" />
                    <button id="search-button" type="submit">
                        <span><i class="fa fa-search"></i></span>
                    </button>
                </form>
            </div>
        </div>
    </div>
</header>
```

### Footer Structure

The footer ([`index.html:349-497`](index.html:349)) contains:

```html
<footer class="footer-area section-pt">
    <div class="container">
        <div class="footer-border"></div>
        <div class="row">
            <!-- Popular Posts -->
            <div class="col-lg-8">...</div>
            
            <!-- Tags Cloud -->
            <div class="col-lg-2 col-sm-6">...</div>
            
            <!-- Useful Links -->
            <div class="col-lg-2 col-sm-6">...</div>
        </div>
        
        <!-- Copyright -->
        <div class="row">
            <div class="col">
                <div class="mingo-footer-bottom text-center pt-3 pb-3">
                    <p>© Copyright - Mingo - Designed by <a href="https://themeix.com/">Themeix</a></p>
                </div>
            </div>
        </div>
    </div>
</footer>
```

---

## Updating Section Content

### Updating Header Logo

1. **Replace logo image:**
   - Place your logo in `assets/images/`
   - Recommended size: 200x50px

2. **Update HTML** (in all HTML files):
   ```html
   <div class="themeix-logo float-start">
       <a class="themeix-brand" href="index.html">
           <img src="assets/images/your-logo.png" alt="Your Logo">
       </a>
   </div>
   ```

### Updating Navigation Menu

Edit the navigation in all HTML files:

```html
<nav class="themeix-menu float-start">
    <ul id="navigation-menu" class="slimmenu">
        <li class="has-submenu">
            <a href="index.html">Home</a>
            <ul>
                <li><a href="index.html">Home V1</a></li>
                <li><a href="index-v2.html">Home V2</a></li>
                <li><a href="index-v3.html">Home V3</a></li>
                <li><a href="index-v4.html">Home V4</a></li>
            </ul>
        </li>
        <li><a href="about.html">About</a></li>
        <li class="has-submenu">
            <a href="#">Page</a>
            <ul>
                <li><a href="authors.html">Authors</a></li>
                <li><a href="tags.html">Tags</a></li>
                <li><a href="blog-details.html">Blog Details V1</a></li>
                <li><a href="blog-details-right-sidebar.html">Blog Details V2</a></li>
                <li><a href="404.html">404</a></li>
            </ul>
        </li>
        <li><a href="contact.html">Contact</a></li>
    </ul>
</nav>
```

### Updating Blog Posts

Each blog post card follows this structure ([`index.html:86-102`](index.html:86)):

```html
<div class="col-lg-4 col-sm-6 grid-item">
    <div class="mingo-feature-post mb-30">
        <div class="mingo-meta">
            <div class="mingo-tag">
                <p><i class="fa fa-tag" aria-hidden="true"></i>
                   <a href="tag.html">Lifestyle</a>
                </p>
                <p><i class="fa fa-clock-o" aria-hidden="true"></i>08 Min Read</p>
            </div>
            <div class="mingo-icon image-icon">
                <i class="fa fa-picture-o" aria-hidden="true"></i>
            </div>
            <div class="mingo-post-title">
                <h4 class="heading-4">
                    <a href="blog-details.html">Your Post Title Here</a>
                </h4>
            </div>
        </div>
        <div class="mingo-post-img">
            <a href="blog-details.html">
                <img src="assets/images/your-image.jpg" alt="post-img" />
            </a>
        </div>
    </div>
</div>
```

**Post Types:**
- **Image Post**: Use `image-icon` class
- **Video Post**: Use `video-icon` class
- **Link Post**: Use `share-icon` class

### Updating Featured Slider (Home V2)

Edit the slider in [`index-v2.html:96-162`](index-v2.html:96):

```html
<div class="top-slider owl-carousel">
    <div class="item">
        <div class="mingo-feature-post mb-30">
            <div class="mingo-meta">
                <div class="mingo-tag">
                    <p><i class="fa fa-tag" aria-hidden="true"></i>
                       <a href="tag.html">Featured</a>
                    </p>
                    <p><i class="fa fa-clock-o" aria-hidden="true"></i>08 Min Read</p>
                </div>
                <div class="mingo-post-title">
                    <h4 class="heading-4">
                        <a href="blog-details.html">Your Featured Post Title</a>
                    </h4>
                </div>
            </div>
            <div class="mingo-post-img">
                <a href="blog-details.html">
                    <img src="assets/images/featured-img.jpg" alt="post-img" />
                </a>
            </div>
        </div>
    </div>
    <!-- Add more slider items as needed -->
</div>
```

### Updating Footer Popular Posts

Edit popular posts in [`index.html:358-449`](index.html:358):

```html
<div class="mingo-populer-post">
    <div class="mingo-p-thumb">
        <a href="blog-details.html">
            <img src="assets/images/popular-post-thumb.jpg" alt="popular-post-thumb" />
        </a>
    </div>
    <div class="mingo-meta">
        <div class="mingo-post-title">
            <h6><a href="blog-details.html">Your Popular Post Title</a></h6>
        </div>
        <div class="mingo-tag">
            <p><i class="fa fa-tag" aria-hidden="true"></i>
               <a href="tag.html">Lifestyle</a>
            </p>
        </div>
    </div>
</div>
```

### Updating Footer Tags Cloud

Edit tags in [`index.html:458-467`](index.html:458):

```html
<div class="mingo-widget-details mingo-tags">
    <ul class="list-inline">
        <li><a href="tag.html">Travel</a></li>
        <li><a href="tag.html">Clean</a></li>
        <li><a href="tag.html">Web</a></li>
        <li><a href="tag.html">Design</a></li>
        <li><a href="tag.html">Html</a></li>
        <li><a href="tag.html">Video</a></li>
    </ul>
</div>
```

### Updating Footer Useful Links

Edit useful links in [`index.html:476-485`](index.html:476):

```html
<div class="mingo-widget-details">
    <div class="mingo-widget-link">
        <ul class="list-inline">
            <li><a href="tags.html">Our Category</a></li>
            <li><a href="contact.html">Contact Us</a></li>
            <li><a href="about.html">About Us</a></li>
            <li><a href="tag.html">Tag</a></li>
            <li><a href="authors.html">Authors</a></li>
            <li><a href="blog-details.html">Blog Details V1</a></li>
            <li><a href="blog-details-right-sidebar.html">Blog Details V2</a></li>
            <li><a href="404.html">404</a></li>
        </ul>
    </div>
</div>
```

### Updating Copyright

Edit copyright in [`index.html:492`](index.html:492):

```html
<div class="mingo-footer-bottom text-center pt-3 pb-3">
    <p>© 2024 Your Company Name. All Rights Reserved.</p>
</div>
```

---

## JavaScript Customization

### Custom JavaScript Structure

The main custom JavaScript is in [`assets/js/app.js`](assets/js/app.js).

### Adding Custom Scripts

1. **Edit [`assets/js/app.js`](assets/js/app.js):**
   ```javascript
   $(document).ready(function() {
       // Your custom code here
       
       // Example: Custom function
       function myCustomFunction() {
           console.log('Custom function executed');
       }
       
       // Call your function
       myCustomFunction();
   });
   ```

2. **Rebuild JavaScript:**
   ```bash
   gulp build
   ```

### Owl Carousel Configuration

The template uses Owl Carousel for sliders. Configuration is typically in the vendor files, but you can customize in [`assets/js/app.js`](assets/js/app.js):

```javascript
$('.top-slider').owlCarousel({
    loop: true,
    margin: 10,
    nav: true,
    responsive: {
        0: { items: 1 },
        600: { items: 2 },
        1000: { items: 3 }
    }
});
```

### AOS (Animate On Scroll) Configuration

Initialize AOS in [`assets/js/app.js`](assets/js/app.js):

```javascript
AOS.init({
    duration: 800,
    easing: 'ease-in-out',
    once: true,
    offset: 100
});
```

---

## Generating Production Build

### Step-by-Step Production Build

1. **Clean previous builds:**
   ```bash
   gulp clean
   ```

2. **Build production assets:**
   ```bash
   gulp build:production
   ```

   This will:
   - Compile and minify all SCSS files
   - Bundle and minify all JavaScript files
   - Copy all assets to `dist/production/`
   - Optimize file sizes

3. **Create zip files:**
   ```bash
   gulp production
   ```

   This creates:
   - `dist/production-html-mingo.zip` - Production-ready files
   - `dist/dev-html-mingo.zip` - Development files

### Production Build Contents

The production build includes:
- All HTML files
- Minified CSS files
- Minified JavaScript files
- All images
- All fonts
- PHP files (if any)

### Deploying to Production

1. **Extract `production-html-mingo.zip`**
2. **Upload contents to your web server**
3. **Ensure file permissions are correct**
4. **Test all functionality**

---

## Template Variations

### Home V1 (index.html)
- Grid layout with blog posts
- No featured slider
- Clean, minimal design

### Home V2 (index-v2.html)
- Featured carousel at top
- Grid layout below slider
- More dynamic layout

### Home V3 (index-v3.html)
- Hero section with title and description
- Grid layout
- Suitable for landing pages

### Home V4 (index-v4.html)
- Alternative layout variation
- Different post arrangement

### Switching Between Variations

To use a different homepage as your main page:

1. **Rename the desired file:**
   ```bash
   mv index.html index-v1-backup.html
   mv index-v2.html index.html
   ```

2. **Update navigation links** in all files to point to the correct homepage

---

## Common Customizations

### Changing the Favicon

1. **Create your favicon** (16x16px or 32x32px)
2. **Save as `favicon.ico`** in `assets/images/`
3. **Update HTML** (if using different filename):
   ```html
   <link rel="shortcut icon" type="image/ico" href="assets/images/your-favicon.ico">
   ```

### Adding Google Fonts

1. **Add to [`assets/scss/base/fonts.scss`](assets/scss/base/fonts.scss):**
   ```scss
   @import url('https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;700&display=swap');
   ```

2. **Update variables** in [`assets/scss/abstracts/_variables.scss`](assets/scss/abstracts/_variables.scss):
   ```scss
   $font-family-base: 'Roboto', sans-serif;
   ```

3. **Rebuild CSS:**
   ```bash
   gulp build
   ```

### Adding Custom Fonts

1. **Place font files** in `assets/fonts/`
2. **Add font-face** in [`assets/scss/base/fonts.scss`](assets/scss/base/fonts.scss):
   ```scss
   @font-face {
       font-family: 'CustomFont';
       src: url('../fonts/custom-font.woff2') format('woff2'),
            url('../fonts/custom-font.woff') format('woff');
       font-weight: normal;
       font-style: normal;
   }
   ```

3. **Update variables** and rebuild

### Changing Color Scheme

1. **Edit [`assets/scss/abstracts/_variables.scss`](assets/scss/abstracts/_variables.scss)**
2. **Update color variables:**
   ```scss
   $primary-color: #your-color;
   $secondary-color: #your-color;
   ```
3. **Rebuild CSS:**
   ```bash
   gulp build
   ```

### Adding Social Media Links

Add social links in the footer or header:

```html
<div class="social-links">
    <a href="https://facebook.com/yourpage" target="_blank">
        <i class="fa fa-facebook"></i>
    </a>
    <a href="https://twitter.com/yourhandle" target="_blank">
        <i class="fa fa-twitter"></i>
    </a>
    <a href="https://instagram.com/yourhandle" target="_blank">
        <i class="fa fa-instagram"></i>
    </a>
</div>
```

### Contact Form Integration

The template includes [`contact.php`](contact.php) for form handling. To customize:

1. **Edit [`contact.php`](contact.php)**
2. **Update email recipient:**
   ```php
   $to = 'your-email@example.com';
   ```
3. **Configure SMTP settings** if using email service

---

## Troubleshooting

### Gulp Build Issues

**Problem:** SCSS compilation fails
```
Solution: Check for syntax errors in SCSS files
```

**Problem:** JavaScript bundling fails
```
Solution: Check for syntax errors in JS files, run jshint
```

**Problem:** BrowserSync not working
```
Solution: Check if port 3000 is available, try different port
```

### CSS Not Updating

**Problem:** Changes not reflected after SCSS edit
```
Solution: 
1. Run `gulp build` to recompile
2. Clear browser cache
3. Check if app.min.css is being served
```

### Images Not Loading

**Problem:** Images showing broken
```
Solution:
1. Check file paths are correct
2. Ensure images exist in assets/images/
3. Check file permissions
```

### Responsive Issues

**Problem:** Layout breaks on mobile
```
Solution:
1. Check media queries in SCSS
2. Ensure Bootstrap classes are correct
3. Test on actual devices
```

### Performance Issues

**Problem:** Site loads slowly
```
Solution:
1. Optimize images (use WebP format)
2. Minify CSS and JS (already done by Gulp)
3. Enable gzip compression on server
4. Use CDN for vendor libraries
```

---

## Best Practices

1. **Always run `gulp build`** after SCSS or JS changes
2. **Use version control** (Git) to track changes
3. **Test on multiple browsers** and devices
4. **Optimize images** before adding to the template
5. **Keep backups** of original files
6. **Follow the existing code structure** for consistency
7. **Use meaningful class names** when adding custom CSS
8. **Comment your code** for future reference
9. **Test production build** before deployment
10. **Keep dependencies updated** with `npm update`

---

## Support & Resources

- **Template Version:** 2.1.0
- **Designed by:** Themeix
- **Website:** https://themeix.com
- **License:** MIT

### Additional Resources
- [Bootstrap 5 Documentation](https://getbootstrap.com/docs/5.3/)
- [Gulp Documentation](https://gulpjs.com/)
- [Sass Documentation](https://sass-lang.com/documentation)
- [Owl Carousel Documentation](https://owlcarousel2.github.io/OwlCarousel2/)
- [AOS Documentation](https://michalsnik.github.io/aos/)

---

## Changelog

### Version 2.1.0
- Refactored Gulp build system for industry standards
- Removed HTML injection tasks
- Improved task organization
- Enhanced error handling
- Better documentation

---

**End of Documentation**

For questions or support, please visit https://themeix.com
