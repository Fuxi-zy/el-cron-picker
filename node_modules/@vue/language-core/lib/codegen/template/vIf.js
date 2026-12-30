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
exports.generateVIf = generateVIf;
const CompilerDOM = __importStar(require("@vue/compiler-dom"));
const muggle_string_1 = require("muggle-string");
const shared_1 = require("../../utils/shared");
const codeFeatures_1 = require("../codeFeatures");
const utils_1 = require("../utils");
const bindingReferences_1 = require("./bindingReferences");
const interpolation_1 = require("./interpolation");
const templateChild_1 = require("./templateChild");
function* generateVIf(options, ctx, node) {
    const originalBlockConditionsLength = ctx.conditions.length;
    for (let i = 0; i < node.branches.length; i++) {
        const branch = node.branches[i];
        if (i === 0) {
            yield `if `;
        }
        else if (branch.condition) {
            yield `else if `;
        }
        else {
            yield `else `;
        }
        let addedBlockCondition = false;
        if (branch.condition?.type === CompilerDOM.NodeTypes.SIMPLE_EXPRESSION) {
            const { content, loc } = branch.condition;
            const codes = [...(0, interpolation_1.generateInterpolation)(options, ctx, options.template, codeFeatures_1.codeFeatures.all, content, loc.start.offset, `(`, `)`, true)];
            yield* codes;
            ctx.addCondition((0, muggle_string_1.toString)(codes), ...analyzeCondition(options, ctx, content));
            addedBlockCondition = true;
            yield ` `;
        }
        yield `{${utils_1.newLine}`;
        for (const child of branch.children) {
            yield* (0, templateChild_1.generateTemplateChild)(options, ctx, child, i !== 0, true);
        }
        yield `}${utils_1.newLine}`;
        if (addedBlockCondition) {
            const condition = ctx.conditions[ctx.conditions.length - 1];
            condition.text = `!${condition.text}`;
        }
    }
    ctx.conditions.length = originalBlockConditionsLength;
}
/**
 * Whether closures lose what the condition narrows, and the variables that its code reads by name.
 *
 * Closures keep the narrowing of `const` identifiers: the locals of the template and the setup consts. They do not
 * keep the narrowing of a property access, which is also how the other setup bindings and the context are read, like
 * `x.value` and `__VLS_ctx.x`.
 *
 * A scope within may declare one of the names again. A local of the expression itself, like the parameter of a
 * callback, is no such name: no code out of the expression reads it.
 */
function analyzeCondition(options, ctx, code) {
    const ts = options.typescript;
    const outerScopes = [...ctx.scopes];
    const ast = (0, utils_1.getTypeScriptAST)(ts, options.template, `(${code})`);
    const names = [];
    let replayed = false;
    const scope = ctx.scope();
    for (const { id, skipped } of (0, bindingReferences_1.forEachDeclarations)(ts, ast, ast, ctx, scope, true)) {
        const name = (0, shared_1.getNodeText)(ts, id, ast);
        if (skipped) {
            if (outerScopes.some(scope => scope.has(name))) {
                names.push(name);
            }
            continue;
        }
        replayed ||= !options.setupConsts.has(name);
        if (options.setupConsts.has(name) || options.setupRefs.has(name) || options.setupBindings.has(name)) {
            names.push(name);
        }
    }
    scope.end();
    const visit = (node) => ts.isPropertyAccessExpression(node)
        || ts.isElementAccessExpression(node)
        || !!ts.forEachChild(node, visit);
    replayed ||= !!ts.forEachChild(ast, visit);
    return [replayed, names];
}
//# sourceMappingURL=vIf.js.map