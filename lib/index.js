// Dependencies
const protocols = require("protocols");

/**
 * isSsh
 * Checks if an input value is a ssh url or not.
 *
 * @name isSsh
 * @function
 * @param {String|Array} input The input url or an array of protocols.
 * @return {Boolean} `true` if the input is a ssh url, `false` otherwise.
 */
function isSsh(input) {

    if (Array.isArray(input)) {
        return input.indexOf("ssh") !== -1 || input.indexOf("rsync") !== -1;
    }

    if (typeof input !== "string") {
        return false;
    }

    // Data URIs (e.g. data:text/html,<html></html>) are never ssh urls
    if (/^data:([\w.+-]+\/[\w.+-]+)?(;[^,]*)?,/i.test(input)) {
        return false;
    }

    const prots = protocols(input);
    const protIndex = input.indexOf("://");
    if (protIndex !== -1) {
        input = input.substring(protIndex + 3);
    }
    if (isSsh(prots)) {
        return true;
    }

    // TODO This probably could be improved :)
    const urlPortPattern = new RegExp('\.([a-zA-Z\\d]+):(\\d+)\/');
    return !input.match(urlPortPattern) && input.indexOf("@") < input.indexOf(":");
}

module.exports = isSsh;
