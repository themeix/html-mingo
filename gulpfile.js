(function() {

    'use strict';

    // Include Gulp & Plugins
    var gulp = require('gulp'),
        sass = require('gulp-sass'),
        cleanCSS = require('gulp-clean-css'),
        autoprefixer = require('gulp-autoprefixer'),
        concat = require('gulp-concat'),
        rename = require('gulp-rename'),
        uglify = require('gulp-uglify'),
        terser = require('gulp-terser'),
        jshint = require('gulp-jshint'),
        plumber = require('gulp-plumber'),
        gutil = require('gulp-util'),
        replace = require('gulp-replace'),
        size = require('gulp-size'),
        zip = require('gulp-zip'),
        fs = require('fs');

    // Set the compiler to use Dart Sass instead of Node Sass
    sass.compiler = require('node-sass');

    var onError = function(err) {
        console.log('An error occurred:', gutil.colors.magenta(err.message));
        gutil.beep();
        this.emit('end');
    };

    // SASS
    gulp.task('sass', function(done) {
        return gulp.src('./assets/scss/*.scss')
            .pipe(plumber({
                errorHandler: onError
            }))
            .pipe(sass())
            .pipe(autoprefixer())
            .pipe(gulp.dest('./assets/css'))
			.pipe(rename({
                suffix: '.min'
            }))
			 .pipe(cleanCSS())
            .pipe(gulp.dest('./assets/css'))
            .pipe(size())
        done();
    });


    gulp.task('vendor_css', function(done) {
        return gulp.src([

                // Add Your CSS Stylesheets Here 
                './bower_components/bootstrap/dist/css/bootstrap.min.css',
                './assets/css/responsive-menu.css',
                './assets/css/lightbox.min.css',
                './assets/css/fontawesome-all.min.css',
                './bower_components/owl.carousel/dist/assets/owl.carousel.min.css',
                './bower_components/aos/dist/aos.css'
            ])
            .pipe(concat('vendors.css'))
            .pipe(rename({
                suffix: '.min'
            }))
			 .pipe(cleanCSS())
            .pipe(gulp.dest('./assets/css'))
            .pipe(size())
        done();
    });

    gulp.task('js', function(done) {
        return gulp.src([

                // Add Your JS Sciprts Here 	

                './bower_components/jquery/dist/jquery.js',
                './bower_components/bootstrap/dist/js/bootstrap.min.js',
                './assets/js/responsive-menu.js',
                './bower_components/scrollup/dist/jquery.scrollUp.min.js',
                './assets/js/lightbox.min.js',
                './assets/js/fontawesome.min.js',
                './assets/js/isotope.pkgd.min.js',
                './bower_components/aos/dist/aos.js',
                './bower_components/owl.carousel/dist/owl.carousel.min.js',
                './assets/js/app.js'

            ])

            .pipe(jshint())
            .pipe(jshint.reporter('jshint-stylish'))
            .pipe(concat('build.js'))
            .pipe(rename({
                suffix: '.min'
            }))
            .pipe(terser())
            .pipe(gulp.dest('./assets/js'))
            .pipe(size())
        done();
    });

 
    gulp.task('app_css', function(done) {
        return gulp.src(['./assets/css/vendors.min.css', './assets/css/style.min.css'])
            .pipe(concat('app.css'))
            .pipe(cleanCSS())
            .pipe(rename({
                suffix: '.min'
            }))
            .pipe(gulp.dest('./assets/css'))
            .pipe(size())
        done();
    });



    gulp.task('watch', function() {
        gulp.watch('assets/scss/**/*.scss', gulp.series('build_css'));
        gulp.watch(['./assets/js/app.js'], gulp.series('js'));
    });

    gulp.task(
        'build_css',
        gulp.series('sass', 'vendor_css', 'app_css')
    );

    gulp.task(
        'build',
        gulp.series('build_css', 'js')
    );



    gulp.task('zip', () =>
        gulp.src([
            './**/*',
            '.editorconfig',
            '.jshintignore',
            '.jshintrc',
            '!.gitattributes',
            '!README.md',
            '!.gitignore',
            '!./node_modules/**',
            '!./bower_components/**',
            '!./dist/**',
            '!./git/**'
        ])
        .pipe(zip('html-mingo.zip'))
        .pipe(gulp.dest('dist'))
        .pipe(size())
    );

    gulp.task(
        'default',
        gulp.series('build', 'watch')
    );

})();