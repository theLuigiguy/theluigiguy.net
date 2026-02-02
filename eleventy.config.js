import eleventyNavigationPlugin from "@11ty/eleventy-navigation";
import sortByDateTaken from "./src/utils/sort-by-date-taken.js";
import galleryImageThumbHelper from "./src/utils/image-thumb-helper.js";
import fs from "fs";

const GALLERY_DIR = './src/images/gallery';

export default function (eleventyConfig) {
    eleventyConfig.setInputDirectory('src');
    eleventyConfig.setOutputDirectory('dist');

    // Plugins
    eleventyConfig.addPlugin(eleventyNavigationPlugin);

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
        const dir = "src/images/gallery";

        return fs
            .readdirSync(dir)
            .filter(f => /\.(jpe?g|png|webp)$/i.test(f))
            .map(f => ({
                src: `${dir}/${f}`,
                filename: f,
            }));
    });

}

export const config = {
    markdownTemplateEngine: 'njk',
    htmlTemplateEngine: 'njk',
};