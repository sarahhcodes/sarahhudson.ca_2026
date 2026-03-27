const eleventyNavigationPlugin = require("@11ty/eleventy-navigation");
const { eleventyImageTransformPlugin } = require("@11ty/eleventy-img");

module.exports = function(eleventyConfig) {
	// Output directory: _site

	// Copy `img/` to `_site/img/`
	eleventyConfig.addPassthroughCopy("img");

    // Copy 'bundle.css' to '_site'
	eleventyConfig.addPassthroughCopy("bundle.css");

    // Copy 'bundle.js' to '_site'
	eleventyConfig.addPassthroughCopy("bundle.js");

	// Add Navigation Plugin
	eleventyConfig.addPlugin(eleventyNavigationPlugin);

	// Add eleventy-img
	eleventyConfig.addPlugin(eleventyImageTransformPlugin);
};