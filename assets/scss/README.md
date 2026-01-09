# SCSS Architecture Documentation

## Overview

This project follows the **7-1 pattern** for SCSS organization, which is a widely-adopted industry standard for maintaining scalable and maintainable stylesheets.

## Directory Structure

```
assets/scss/
├── abstracts/           # Variables, functions, mixins, and placeholders
│   ├── _variables.scss   # Global variables (colors, fonts, spacing, etc.)
│   ├── _functions.scss   # Reusable SCSS functions
│   ├── _mixins.scss     # Reusable mixins
│   └── _placeholders.scss # Placeholder selectors for extending
├── base/               # Base styles and utilities
│   ├── _reset.scss      # CSS reset and base element styles
│   ├── _typography.scss # Typography settings
│   └── _utilities.scss  # Utility classes
├── components/          # Reusable UI components
│   ├── _buttons.scss    # Button styles
│   ├── _forms.scss      # Form elements
│   ├── _navigation.scss  # Navigation menus
│   ├── _cards.scss      # Card components
│   └── _social.scss     # Social media components
├── layout/             # Layout-specific styles
│   ├── _header.scss     # Header layout
│   ├── _footer.scss     # Footer layout
│   └── _sections.scss   # Section layouts (banner, slider, etc.)
├── pages/              # Page-specific styles
│   ├── _blog.scss      # Blog pages
│   ├── _author.scss    # Author pages
│   ├── _contact.scss   # Contact page
│   └── _error-page.scss # 404 error page
├── vendors/            # Third-party library overrides
│   └── _overrides.scss # Vendor-specific overrides
├── main.scss           # Main entry point (imports all partials)
└── style.scss          # Legacy file (kept for compatibility)
```

## File Naming Convention

- All partial files start with an underscore (`_`) to indicate they should not be compiled individually
- Main entry file (`main.scss`) does not start with an underscore
- Use kebab-case for file names (e.g., `_error-page.scss`)

## Import Order

The [`main.scss`](main.scss) file imports partials in the following order:

1. **Abstracts** - Variables, functions, mixins, placeholders (no output CSS)
2. **Base** - Reset, typography, utilities (foundational styles)
3. **Components** - Reusable UI components (buttons, forms, cards, etc.)
4. **Layout** - Layout structures (header, footer, sections)
5. **Pages** - Page-specific styles
6. **Vendors** - Third-party library overrides
7. **Utilities & Animations** - Additional utilities and keyframe animations

## Abstracts

### Variables ([`_variables.scss`](abstracts/_variables.scss))
Contains all global variables organized by category:
- Colors (primary, secondary, semantic colors)
- Typography (font families, sizes, weights)
- Spacing (padding, margins)
- Transitions (durations, easings)
- Border radius
- Box shadows
- Z-index layers
- Breakpoints

### Functions ([`_functions.scss`](abstracts/_functions.scss))
Reusable SCSS functions:
- `px-to-em()` - Convert pixels to em
- `px-to-rem()` - Convert pixels to rem
- `strip-unit()` - Remove units from values
- `fluid-type()` - Calculate fluid typography
- `adjust-color-lightness()` - Adjust color lightness
- `adjust-color-saturation()` - Adjust color saturation
- `fade()` - Reduce color opacity
- `tint()` - Mix color with white
- `shade()` - Mix color with black

### Mixins ([`_mixins.scss`](abstracts/_mixins.scss))
Reusable mixins:
- `transition()` - Apply transitions
- `flex-center()` - Center with flexbox
- `absolute()` - Absolute positioning
- `fixed()` - Fixed positioning
- `border-radius()` - Apply border radius
- `box-shadow()` - Apply box shadow
- `text-overflow()` - Text overflow handling
- `clearfix()` - Clear floats
- `mobile()`, `tablet()`, `desktop()`, `desktop-xl()` - Responsive breakpoints
- `button-variant()` - Create button variants
- `card-hover()` - Card hover effect
- `bg-overlay()` - Background overlay
- `image-cover()` - Image cover styling
- `dotted-box()` - Dotted border box
- `underline-decoration()` - Underline decoration

### Placeholders ([`_placeholders.scss`](abstracts/_placeholders.scss))
Placeholder selectors for extending:
- `%clearfix` - Clear floats
- `%list-reset` - Reset list styles
- `%image-cover` - Cover image styling
- `%flex-center` - Flex centering
- `%absolute-center` - Absolute centering
- `%button-base` - Base button styles
- `%card-base` - Base card styles
- `%section-padding` - Section spacing
- `%owl-nav-button` - Owl carousel navigation
- `%dotted-box` - Dotted border box
- `%underline-decoration` - Underline decoration
- `%hover-lift` - Hover lift effect
- `%social-link` - Social link styling
- `%tag` - Tag styling
- `%meta-info` - Meta info styling
- `%form-input` - Form input styling

## Base

### Reset ([`_reset.scss`](base/_reset.scss))
Modern CSS reset with:
- Box-sizing normalization
- HTML/body base styles
- Image handling
- Link normalization
- List reset
- Form element normalization
- Accessibility improvements

### Typography ([`typography.scss`](base/typography.scss))
Typography settings (existing file)

### Utilities ([`_utilities.scss`](base/_utilities.scss))
Utility classes for:
- Background colors
- Spacing (margin, padding)
- Text alignment
- Text transformation
- Display properties
- Position utilities
- Overflow handling
- Width utilities
- Border utilities
- Cursor utilities
- Icon backgrounds

## Components

### Buttons ([`_buttons.scss`](components/_buttons.scss))
Button styles:
- Base button styles
- Primary/dark buttons
- Load more button
- Loading button
- Post button
- Focus states

### Forms ([`_forms.scss`](components/_forms.scss))
Form components:
- Form control focus
- Form labels
- Form inputs
- Textarea
- Form row padding
- Search form
- Help block
- Message styling

### Navigation ([`_navigation.scss`](components/_navigation.scss))
Navigation components:
- Header styles
- Logo styling
- Collapse button
- Navigation menu
- Slim menu
- Submenu styling
- Submenu toggle
- Page header

### Cards ([`_cards.scss`](components/_cards.scss))
Card components:
- Feature post card
- White box
- Contact widget

### Social ([`_social.scss`](components/_social.scss))
Social components:
- Social icon
- Social meta
- Meta info list

## Layout

### Header ([`_header.scss`](layout/_header.scss))
Header layout styles

### Footer ([`_footer.scss`](layout/_footer.scss))
Footer layout styles:
- Inner title
- Widget links
- Footer border
- Popular posts
- Post title
- Thumbnail
- Meta
- Tags
- Footer bottom

### Sections ([`_sections.scss`](layout/_sections.scss))
Section layouts:
- Banner wrapper
- Banner content
- Top slider
- Owl dots

## Pages

### Blog ([`_blog.scss`](pages/_blog.scss))
Blog page styles:
- Blog thumbnail
- Post entry content
- Fluid image
- Image gallery
- Tags social meta
- Author bio details
- Comments details
- Blockquote
- Post categories
- Tags cloud
- Post style 1

### Author ([`_author.scss`](pages/_author.scss))
Author page styles:
- Author bio
- Author feature
- Author name

### Contact ([`_contact.scss`](pages/_contact.scss))
Contact page styles (contact widget in cards)

### Error Page ([`_error-page.scss`](pages/_error-page.scss))
404 error page styles:
- Error area
- Error text

## Vendors

### Overrides ([`_overrides.scss`](vendors/_overrides.scss)
Third-party library overrides (placeholder for future use)

## Best Practices

1. **Use Variables**: Always use variables for colors, spacing, and fonts instead of hardcoding values
2. **Use Mixins**: Leverage mixins for repeated patterns (responsive breakpoints, transitions)
3. **Use Placeholders**: Use placeholders (`%`) instead of classes for extending when possible
4. **Nest Selectors**: Nest only 3-4 levels deep to avoid specificity issues
5. **Mobile-First**: Write mobile styles first, then use `@include desktop()` for larger screens
6. **Component-Based**: Organize styles by component, not by page
7. **Consistent Naming**: Use BEM-like naming for component classes
8. **Comment Sections**: Add clear comments to separate logical sections
9. **Avoid `!important`**: Only use when absolutely necessary
10. **Keep Files Small**: If a file gets too large (>500 lines), consider splitting it

## Adding New Styles

1. Determine if the style is a **component**, **layout**, or **page-specific**
2. Create or edit the appropriate partial file in the corresponding directory
3. Import the partial in [`main.scss`](main.scss) in the correct order
4. Use variables, mixins, and placeholders from the `abstracts` folder
5. Test the compilation: `npm run serve` or `gulp sass`

## Migration Notes

- The original [`style.scss`](style.scss) file has been refactored into multiple partials
- All styles have been preserved and reorganized
- The new structure follows industry best practices
- Compilation is successful and working
- Both [`style.scss`](style.scss) and [`main.scss`](main.scss) can be used as entry points

## Compilation

The project uses Gulp for SCSS compilation. The build process:
1. Watches for changes in `.scss` files
2. Compiles SCSS to CSS
3. Outputs to `assets/css/`
4. Auto-reloads the browser via Browsersync

Run the development server:
```bash
npm run serve
```

## Resources

- [Sass Documentation](https://sass-lang.com/documentation)
- [7-1 Pattern](https://sass-guidelin.es/#architecture)
- [BEM Methodology](http://getbem.com/)
