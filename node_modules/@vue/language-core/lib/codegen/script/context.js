"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createScriptCodegenContext = createScriptCodegenContext;
const localTypes_1 = require("../localTypes");
function createScriptCodegenContext(options) {
    const localTypes = (0, localTypes_1.getLocalTypesGenerator)(options.vueCompilerOptions, options.scriptLang);
    const inlayHints = [];
    return {
        generatedTypes: new Set(),
        /**
         * The types of the props that have defaults, and of the objects whose properties are those defaults as the
         * `default` option of a prop takes them.
         */
        propDefaults: undefined,
        localTypes,
        inlayHints,
    };
}
//# sourceMappingURL=context.js.map