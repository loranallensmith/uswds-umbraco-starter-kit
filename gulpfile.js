/* gulpfile.js */

const uswds = require("@uswds/compile");

/**
 * USWDS version
 */

uswds.settings.version = 3;

/**
 * Path settings
 * Set as many as you need
 */

uswds.paths.dist.img = "./wwwroot/assets/uswds/img"
uswds.paths.dist.fonts = "./wwwroot/assets/uswds/fonts"
uswds.paths.dist.js = "./wwwroot/assets/uswds/js"
uswds.paths.dist.css = "./wwwroot/assets/uswds/css";
uswds.paths.dist.theme = "./sass";

/**
 * Exports
 * Add as many as you need
 */

exports.init = uswds.init;
exports.compile = uswds.compile;