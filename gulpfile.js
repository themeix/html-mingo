/*!
 * Themeix Gulp Package (https://themeix.com/)
 * Copyright 2016-2019 themeix team
 * Licensed under MIT
 * Available Main Task Command : production, build, zip
 */

'use strict';

const { src, dest, task, watch, series, parallel } = require('gulp');
const sass = require('sass');
const gulpSass = require('gulp-sass');
const cleanCSS = require('gulp-clean-css');
const autoprefixer = require('gulp-autoprefixer');
const concat = require('gulp-concat');
const rename = require('gulp-rename');
const terser = require('gulp-terser');
const jshint = require('gulp-jshint');
const plumber = require('gulp-plumber');
const replace = require('gulp-replace');
const size = require('gulp-size');
const zip = require('gulp-zip');
const del = require('del');
const gulpCopy = require('gulp-copy');
const inject = require('gulp-inject');
const path = require('path');
const browserSync = require('browser-sync').create();

// Configuration
const config = {
    fileName: 'html-mingo.zip',
    paths: {
        src: {
            scss: './assets/scss/**/*.scss',
            scssMain: './assets/scss/*.scss',
            css: './assets/css',
            js: './assets/js',
            html: './*.html',
            dist: './dist/production'
        },
        dist: {
            css: './dist/production/assets/css',
            js: './dist/production/assets/js',
            root: './dist/production'
        }
    },
    cssFiles: [
        './assets/css/bootstrap.min.css',
        './assets/css/responsive-menu.css',
        './assets/css/lightbox.min.css',
        './assets/css/fontawesome-all.min.css',
        './assets/css/owl.carousel.min.css',
        './assets/css/aos.css'
    ],
    jsFiles: [
        './assets/js/jquery.js',
        './assets/js/bootstrap.bundle.min.js',
        './assets/js/responsive-menu.js',
        './assets/js/jquery.scrollUp.min.js',
        './assets/js/lightbox.min.js',
        './assets/js/fontawesome.min.js',
        './assets/js/isotope.pkgd.min.js',
        './assets/js/aos.js',
        './assets/js/owl.carousel.min.js',
        './assets/js/app.js'
    ],
    productionCssFiles: [
        './dist/production/assets/css/bootstrap.min.css',
        './dist/production/assets/css/responsive-menu.css',
        './dist/production/assets/css/lightbox.min.css',
        './dist/production/assets/css/fontawesome-all.min.css',
        './dist/production/assets/css/owl.carousel.min.css',
        './dist/production/assets/css/aos.css',
        './dist/production/assets/css/style.css'
    ],
    productionJsFiles: [
        './dist/production/assets/js/jquery.js',
        './dist/production/assets/js/bootstrap.bundle.min.js',
        './dist/production/assets/js/owl.carousel.min.js',
        './dist/production/assets/js/responsive-menu.js',
        './dist/production/assets/js/jquery.scrollUp.min.js',
        './dist/production/assets/js/lightbox.min.js',
        './dist/production/assets/js/fontawesome.min.js',
        './dist/production/assets/js/isotope.pkgd.min.js',
        './dist/production/assets/js/aos.js',
        './dist/production/assets/js/app.js'
    ]
};

// Error handler
const onError = function(err) {
    console.error('An error occurred:', err.message);
    this.emit('end');
};

// Clean tasks
task('clean', () => del(['dist/**']));

task('clean-production', () => del(config.paths.dist.root, { force: true }));

// Copy tasks
task('copy-css', () => {
    return src(config.cssFiles)
        .pipe(gulpCopy(config.paths.dist.css, { prefix: 1 }))
        .pipe(size());
});

task('copy-js', () => {
    return src(config.jsFiles)
        .pipe(gulpCopy(config.paths.dist.js, { prefix: 1 }))
        .pipe(size());
});

task('copy-all', () => {
    return src([
        './**/*',
        '!**/node_modules/**',
        '!**/dist/**',
        '!**/.git/**',
        '!**/.DS_Store',
        '!.editorconfig',
        '!.jshintignore',
        '!.jshintrc',
        '!gulpfile.js',
        '!package.json',
        '!package-lock.json',
        '!README.md',
        '!.gitignore'
    ])
    .pipe(gulpCopy(config.paths.dist.root))
    .pipe(size());
});

// Sass compilation
task('sass', () => {
    const sassCompiler = gulpSass(sass);
    return src(config.paths.src.scssMain)
        .pipe(plumber({ errorHandler: onError }))
        .pipe(sassCompiler().on('error', sassCompiler.logError))
        .pipe(autoprefixer({
            cascade: false,
            overrideBrowserslist: ['last 2 versions', '> 1%', 'not dead']
        }))
        .pipe(dest(config.paths.src.css))
        .pipe(rename({ suffix: '.min' }))
        .pipe(cleanCSS({
            level: 2,
            rebase: false
        }))
        .pipe(dest(config.paths.src.css))
        .pipe(size());
});

// CSS tasks
task('vendor-css', () => {
    return src(config.cssFiles)
        .pipe(concat('vendors.css'))
        .pipe(rename({ suffix: '.min' }))
        .pipe(cleanCSS({
            level: 2,
            rebase: false
        }))
        .pipe(dest(config.paths.src.css))
        .pipe(size());
});

task('app-css', () => {
    return src(['./assets/css/vendors.min.css', './assets/css/style.min.css'])
        .pipe(concat('app.css'))
        .pipe(cleanCSS({
            level: 2,
            rebase: false
        }))
        .pipe(rename({ suffix: '.min' }))
        .pipe(dest(config.paths.src.css))
        .pipe(size());
});

// JS tasks
task('js', () => {
    return src(config.jsFiles)
        .pipe(jshint())
        .pipe(jshint.reporter('jshint-stylish'))
        .pipe(concat('build.js'))
        .pipe(rename({ suffix: '.min' }))
        .pipe(terser())
        .pipe(dest(config.paths.src.js))
        .pipe(size());
});

// Injection tasks
task('inject-js', () => {
    return src(path.join(config.paths.dist.root, '*.html'))
        .pipe(inject(src(config.productionJsFiles, { read: false }), {
            starttag: '<!-- gulp:{{ext}} -->',
            endtag: '<!-- endgulp -->',
            relative: true
        }))
        .pipe(dest(config.paths.dist.root));
});

task('inject-css', () => {
    return src(path.join(config.paths.dist.root, '*.html'))
        .pipe(inject(src(config.productionCssFiles, { read: false }), {
            starttag: '<!-- gulp:{{ext}} -->',
            endtag: '<!-- endgulp -->',
            relative: true
        }))
        .pipe(dest(config.paths.dist.root));
});

task('remove-extra-code', () => {
    return src(path.join(config.paths.dist.root, '*.html'))
        .pipe(replace('<link rel="stylesheet" href="assets/css/app.min.css">', ''))
        .pipe(replace('<script src="assets/js/build.min.js"></script>', ''))
        .pipe(dest(config.paths.dist.root));
});

// Zip tasks
task('zip-production', () => {
    return src(path.join(config.paths.dist.root, '**/*'))
        .pipe(zip(`production-${config.fileName}`))
        .pipe(dest('./dist'))
        .pipe(size());
});

task('zip-dev', () => {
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
    .pipe(size());
});

// Browser Sync task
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
    watch(config.paths.src.scss, series('sass', 'app-css')).on('change', browserSync.reload);
    
    // Watch JS files
    watch(['./assets/js/**/*.js', '!./assets/js/**/*.min.js'], series('js')).on('change', browserSync.reload);
    
    // Watch HTML files
    watch('./*.html').on('change', browserSync.reload);
});

// Watch task (without server)
task('watch', () => {
    watch(config.paths.src.scss, series('build-css'));
    watch(['./assets/js/app.js'], series('js'));
});

// Build tasks
task('build-css', series('sass', 'vendor-css', 'app-css'));

task('build', series('build-css', 'js'));

task('production', series(
    'clean-production',
    'copy-all',
    'copy-css',
    'copy-js',
    'inject-js',
    'inject-css',
    'remove-extra-code',
    'zip-production',
    'zip-dev'
));

// Default task
task('default', series('build', 'watch'));
