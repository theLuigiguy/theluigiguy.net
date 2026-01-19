import eleventyNavigationPlugin from "@11ty/eleventy-navigation";

export default function (eleventyConfig) {
    eleventyConfig.setInputDirectory('src');
    eleventyConfig.setOutputDirectory('dist');

    // Plugins
    eleventyConfig.addPlugin(eleventyNavigationPlugin);

    // Passthrough copies
    eleventyConfig.addPassthroughCopy('src/stylesheets');
    eleventyConfig.addPassthroughCopy('src/images');
    eleventyConfig.addPassthroughCopy('src/sfx');
    eleventyConfig.addPassthroughCopy('src/fonts');
    eleventyConfig.addPassthroughCopy('src/favicons-icons');
    eleventyConfig.addPassthroughCopy('src/meta');
}

export const config = {
    markdownTemplateEngine: 'njk',
    htmlTemplateEngine: 'njk',
};