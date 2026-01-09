/*!
 * Themeix Gulp Package (https://themeix.com/)
 * Copyright 2016-2026 themeix team
 * Licensed under MIT
 * Available Main Task Command: production, build, zip
 * Refactored for industry standards and maintainability
 */

'use strict';

const { src, dest, task, watch, series, parallel } = require('gulp');
const path = require('path');
const sass = require('sass');
const gulpSass = require('gulp-sass');
const cleanCSS = require('gulp-clean-css');
const autoprefixer = require('gulp-autoprefixer');
const concat = require('gulp-concat');
const rename = require('gulp-rename');
const terser = require('gulp-terser');
const jshint = require('gulp-jshint');
const plumber = require('gulp-plumber');
const size = require('gulp-size');
const zip = require('gulp-zip');
const del = require('del');
const browserSync = require('browser-sync').create();

// ============================================================================
// CONFIGURATION
// ============================================================================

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
    // Vendor CSS files (already minified)
    vendorCss: [
        './assets/css/bootstrap.min.css',
        './assets/css/responsive-menu.css',
        './assets/css/lightbox.min.css',
        './assets/css/fontawesome-all.min.css',
        './assets/css/owl.carousel.min.css',
        './assets/css/aos.css'
    ],
    // Vendor JS files (already minified)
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
    // Custom JS files to bundle
    customJs: [
        './assets/js/app.js'
    ],
    // Browserslist for autoprefixer
    browserslist: [
        'last 2 versions',
        '> 1%',
        'not dead'
    ]
};

// ============================================================================
// ERROR HANDLING
// ============================================================================

const onError = (err) => {
    console.error('\x1b[31m%s\x1b[0m', `Error: ${err.message}`);
    this.emit('end');
};

// ============================================================================
// CLEAN TASKS
// ============================================================================

task('clean', () => del(['dist/**']));

task('clean:production', () => del(config.paths.dist.root, { force: true }));

// ============================================================================
// CSS TASKS
// ============================================================================

// Compile SCSS to CSS
task('styles:compile', () => {
    const sassCompiler = gulpSass(sass);
    return src(config.paths.src.scssMain)
        .pipe(plumber({ errorHandler: onError }))
        .pipe(sassCompiler({
            outputStyle: 'expanded',
            precision: 10
        }).on('error', sassCompiler.logError))
        .pipe(autoprefixer({
            cascade: false,
            overrideBrowserslist: config.browserslist
        }))
        .pipe(dest(config.paths.src.css))
        .pipe(rename({ suffix: '.min' }))
        .pipe(cleanCSS({
            level: 2,
            rebase: false
        }))
        .pipe(dest(config.paths.src.css))
        .pipe(size({ showFiles: true }));
});

// Bundle vendor CSS
task('styles:vendors', () => {
    return src(config.vendorCss)
        .pipe(concat('vendors.css'))
        .pipe(rename({ suffix: '.min' }))
        .pipe(cleanCSS({
            level: 2,
            rebase: false
        }))
        .pipe(dest(config.paths.src.css))
        .pipe(size({ showFiles: true }));
});

// Combine vendor and custom CSS
task('styles:bundle', () => {
    return src([
        './assets/css/vendors.min.css',
        './assets/css/style.min.css'
    ])
        .pipe(concat('app.css'))
        .pipe(rename({ suffix: '.min' }))
        .pipe(cleanCSS({
            level: 2,
            rebase: false
        }))
        .pipe(dest(config.paths.src.css))
        .pipe(size({ showFiles: true }));
});

// Main styles task
task('styles', series('styles:compile', 'styles:vendors', 'styles:bundle'));

// ============================================================================
// JAVASCRIPT TASKS
// ============================================================================

// Bundle vendor JS
task('scripts:vendors', () => {
    return src(config.vendorJs)
        .pipe(concat('vendors.js'))
        .pipe(rename({ suffix: '.min' }))
        .pipe(terser())
        .pipe(dest(config.paths.src.js))
        .pipe(size({ showFiles: true }));
});

// Bundle custom JS with linting
task('scripts:custom', () => {
    return src(config.customJs)
        .pipe(plumber({ errorHandler: onError }))
        .pipe(jshint())
        .pipe(jshint.reporter('jshint-stylish'))
        .pipe(concat('app.js'))
        .pipe(rename({ suffix: '.min' }))
        .pipe(terser())
        .pipe(dest(config.paths.src.js))
        .pipe(size({ showFiles: true }));
});

// Main scripts task
task('scripts', series('scripts:vendors', 'scripts:custom'));

// ============================================================================
// COPY TASKS
// ============================================================================

// Copy CSS to production
task('copy:css', () => {
    return src([
        './assets/css/**/*.css',
        '!./assets/css/**/*.map'
    ])
        .pipe(dest(config.paths.dist.css))
        .pipe(size({ showFiles: true }));
});

// Copy JS to production
task('copy:js', () => {
    return src([
        './assets/js/**/*.js',
        '!./assets/js/**/*.map'
    ])
        .pipe(dest(config.paths.dist.js))
        .pipe(size({ showFiles: true }));
});

// Copy images to production
task('copy:images', () => {
    return src(config.paths.src.images)
        .pipe(dest(config.paths.dist.images))
        .pipe(size({ showFiles: true }));
});

// Copy fonts to production
task('copy:fonts', () => {
    return src(config.paths.src.fonts)
        .pipe(dest(config.paths.dist.fonts))
        .pipe(size({ showFiles: true }));
});

// Copy HTML and PHP to production
task('copy:html', () => {
    return src([
        config.paths.src.html,
        config.paths.src.php
    ])
        .pipe(dest(config.paths.dist.root))
        .pipe(size({ showFiles: true }));
});

// Copy all static assets
task('copy:assets', parallel(
    'copy:css',
    'copy:js',
    'copy:images',
    'copy:fonts',
    'copy:html'
));

// ============================================================================
// BUILD TASKS
// ============================================================================

// Development build
task('build', series('styles', 'scripts'));

// Production build
task('build:production', series(
    'clean:production',
    'build',
    'copy:assets'
));

// ============================================================================
// ZIP TASKS
// ============================================================================

task('zip:production', () => {
    return src(path.join(config.paths.dist.root, '**/*'))
        .pipe(zip(`production-${config.fileName}`))
        .pipe(dest('./dist'))
        .pipe(size({ showFiles: true }));
});

task('zip:dev', () => {
    return src([
        './**/*',
        '.editorconfig',
        '.jshintignore',
        '.jshintrc',
        '!.gitattributes',
        '!README.md',
        '!.gitignore',
        '!**/node_modules/**',
        '!**/dist/**',
        '!**/.git/**'
    ])
        .pipe(zip(`dev-${config.fileName}`))
        .pipe(dest('dist'))
        .pipe(size({ showFiles: true }));
});

// ============================================================================
// SERVE & WATCH TASKS
// ============================================================================

// Browser Sync server
task('serve', () => {
    browserSync.init({
        server: {
            baseDir: './',
            index: 'index.html'
        },
        port: 3000,
        open: true,
        notify: true,
        browser: 'default'
    });

    // Watch SCSS files
    watch(config.paths.src.scss, series('styles')).on('change', browserSync.reload);
    
    // Watch JS files
    watch([
        './assets/js/**/*.js',
        '!./assets/js/**/*.min.js'
    ], series('scripts')).on('change', browserSync.reload);
    
    // Watch HTML files
    watch('./*.html').on('change', browserSync.reload);
});

// Watch without server
task('watch', () => {
    watch(config.paths.src.scss, series('styles'));
    watch('./assets/js/**/*.js', series('scripts'));
});

// ============================================================================
// PRODUCTION TASK
// ============================================================================

task('production', series(
    'build:production',
    'zip:production',
    'zip:dev'
));

// ============================================================================
// DEFAULT TASK
// ============================================================================

task('default', series('build', 'serve'));
