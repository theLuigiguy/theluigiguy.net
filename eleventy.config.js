import eleventyNavigationPlugin from "@11ty/eleventy-navigation";
import galleryImageThumbHelper from "./src/utils/image-thumb-helper.js";
import galleryData from "./src/_data/gallery.json" with { type: 'json' };
import siteBadges from "./src/_data/siteBadges.json" with { type: "json" };
import markdownIt from "markdown-it";
import fs from "fs";
import path from "path";

const GALLERY_DIR = './src/images/gallery';

export default function (eleventyConfig) {
    eleventyConfig.setInputDirectory('src');
    eleventyConfig.setOutputDirectory('dist');

    // Plugins
    eleventyConfig.addPlugin(eleventyNavigationPlugin);
    const md = markdownIt({
        html: true,
        breaks: true,
        linkify: true,
    });
    eleventyConfig.addFilter("markdown", (content) => {
        if (!content) return "";
        return md.render(content);
    });

    // Shortcodes
    eleventyConfig.addNunjucksAsyncShortcode(
        "galleryImage",
        galleryImageThumbHelper
    );

    // Passthrough copies
    eleventyConfig.addPassthroughCopy('src/stylesheets');
    eleventyConfig.addPassthroughCopy('src/images');
    eleventyConfig.addPassthroughCopy('src/sfx');
    eleventyConfig.addPassthroughCopy('src/fonts');
    eleventyConfig.addPassthroughCopy('src/favicons-icons');
    eleventyConfig.addPassthroughCopy('src/meta');

    // Collections
    eleventyConfig.addCollection("photos", () => {
        return galleryData.map(photo => ({
            ...photo,
            src: `src/images/gallery/${photo.filename}`,
            fullpath: `/images/gallery/${photo.filename}`,
        }));
    });

    eleventyConfig.addCollection("siteBadges", function () {
        return siteBadges.map(badge => ({
            ...badge,
            image: badge.filename
                ? `/images/badges/${badge.filename}`
                : null
        }));
    });
};

export const config = {
    markdownTemplateEngine: 'njk',
    htmlTemplateEngine: 'njk'
};