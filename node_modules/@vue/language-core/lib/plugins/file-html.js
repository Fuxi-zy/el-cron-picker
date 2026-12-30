"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const CompilerDOM = __importStar(require("@vue/compiler-dom"));
const utils_1 = require("../template/utils");
const forEachTemplateNode_1 = require("../utils/forEachTemplateNode");
const plugin = ({ vueCompilerOptions }) => {
    return {
        version: 2.2,
        getLanguageId(fileName) {
            if (vueCompilerOptions.petiteVueExtensions.some(ext => fileName.endsWith(ext))) {
                return 'html';
            }
        },
        isValidFile(_fileName, languageId) {
            return languageId === 'html';
        },
        parseSFC2(fileName, languageId, content) {
            if (languageId !== 'html') {
                return;
            }
            let sfc = {
                descriptor: {
                    filename: fileName,
                    source: content,
                    comments: [],
                    template: null,
                    script: null,
                    scriptSetup: null,
                    styles: [],
                    customBlocks: [],
                    cssVars: [],
                    shouldForceReload: () => false,
                    slotted: false,
                },
                errors: [],
            };
            let templateContent = content;
            // the blocks are the elements of the page as the parser reads it; the template compiler reports its errors
            const ast = CompilerDOM.parse(content, { comments: true, onError() { } });
            (0, utils_1.setInnerLocs)(ast, content);
            for (const node of (0, forEachTemplateNode_1.forEachElementNode)(ast)) {
                if (node.tag !== 'script' && node.tag !== 'style') {
                    continue;
                }
                const attrs = new Map(node.props
                    .filter(prop => prop.type === CompilerDOM.NodeTypes.ATTRIBUTE)
                    .map(prop => [prop.name, prop.value?.content]));
                const lang = attrs.get('lang');
                const { loc, innerLoc } = node;
                const blockLoc = {
                    start: { column: -1, line: -1, offset: innerLoc.start.offset },
                    end: { column: -1, line: -1, offset: innerLoc.end.offset },
                    source: innerLoc.source,
                };
                if (node.tag === 'style') {
                    sfc.descriptor.styles.push({
                        attrs: {},
                        content: innerLoc.source,
                        loc: blockLoc,
                        type: 'style',
                        lang,
                    });
                }
                // ignore `<script src="...">`
                else if (!attrs.has('src')) {
                    const type = attrs.has('type') ? 'scriptSetup' : 'script';
                    sfc.descriptor[type] = {
                        attrs: {},
                        content: innerLoc.source,
                        loc: blockLoc,
                        type: 'script',
                        lang,
                    };
                }
                templateContent = templateContent.slice(0, loc.start.offset) + ' '.repeat(loc.end.offset - loc.start.offset)
                    + templateContent.slice(loc.end.offset);
            }
            sfc.descriptor.template = {
                attrs: {},
                content: templateContent,
                loc: {
                    start: { column: -1, line: -1, offset: 0 },
                    end: { column: -1, line: -1, offset: templateContent.length },
                    source: templateContent,
                },
                type: 'template',
                ast: {},
            };
            return sfc;
        },
    };
};
exports.default = plugin;
//# sourceMappingURL=file-html.js.map