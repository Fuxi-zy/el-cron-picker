"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAssetKeys = getAssetKeys;
exports.getAssetName = getAssetName;
const shared_1 = require("@vue/shared");
/**
 * The keys that a registry of directives or components is searched by for the `name` that a template uses, in order,
 * like `resolveAsset` of `@vue/runtime-core` searches them.
 */
function getAssetKeys(name) {
    return [...new Set([name, (0, shared_1.camelize)(name), (0, shared_1.capitalize)((0, shared_1.camelize)(name))])];
}
/** A name that a template can use the registry key `key` by: its hyphenated form if `getAssetKeys` resolves it. */
function getAssetName(key) {
    const name = (0, shared_1.hyphenate)(key);
    return getAssetKeys(name).includes(key) ? name : key;
}
//# sourceMappingURL=assetNames.js.map