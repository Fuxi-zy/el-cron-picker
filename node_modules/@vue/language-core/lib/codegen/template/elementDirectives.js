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
exports.generateElementDirectives = generateElementDirectives;
exports.generateModifiers = generateModifiers;
const CompilerDOM = __importStar(require("@vue/compiler-dom"));
const shared_1 = require("@vue/shared");
const assetNames_1 = require("../../utils/assetNames");
const codeFeatures_1 = require("../codeFeatures");
const names_1 = require("../names");
const utils_1 = require("../utils");
const boundary_1 = require("../utils/boundary");
const camelized_1 = require("../utils/camelized");
const stringLiteralKey_1 = require("../utils/stringLiteralKey");
const elementProps_1 = require("./elementProps");
const interpolation_1 = require("./interpolation");
const objectProperty_1 = require("./objectProperty");
function* generateElementDirectives(options, ctx, node) {
    for (const prop of node.props) {
        if (prop.type !== CompilerDOM.NodeTypes.DIRECTIVE
            || prop.name === 'slot'
            || prop.name === 'on'
            || prop.name === 'model'
            || prop.name === 'bind') {
            continue;
        }
        if (options.isVapor && !(0, shared_1.isBuiltInDirective)(prop.name)) {
            const boundary = yield* boundary_1.Boundary.start('template', prop.loc.start.offset, prop.loc.end.offset, codeFeatures_1.codeFeatures.verification);
            // Vapor custom directives receive value and argument getters instead of a VDOM binding object.
            yield* generateIdentifier(options, ctx, prop);
            yield `(${names_1.names.nonNull}(null), `;
            yield* generateValue(options, ctx, prop, false);
            yield* generateArg(options, ctx, prop, false);
            yield* generateModifiers(prop, 'modifiers', false);
            yield `)`;
            yield boundary.end();
            yield utils_1.endOfLine;
        }
        else {
            const hookVar = ctx.getInternalVariable();
            yield `const ${hookVar} = ${names_1.names.asFunctionalDirective}(`;
            yield* generateIdentifier(options, ctx, prop);
            yield `, ${(0, utils_1.asType)(`import('${options.vueCompilerOptions.lib}').ObjectDirective`, options.scriptLang)})${utils_1.endOfLine}`;
            const boundary = yield* boundary_1.Boundary.start('template', prop.loc.start.offset, prop.loc.end.offset, codeFeatures_1.codeFeatures.verification);
            yield `${hookVar}(${names_1.names.nonNull}(null), { ...${names_1.names.directiveBindingRestFields}, `;
            yield* generateArg(options, ctx, prop);
            yield* generateModifiers(prop);
            yield* generateValue(options, ctx, prop);
            // Vue invokes hooks with all four arguments regardless of the declared
            // arity; the trailing args are sized to the hook's own params, so generic
            // and overloaded hooks are checked without rebuilding their signatures.
            yield `},${utils_1.newLine}...${names_1.names.directiveHookArgsRest}(${hookVar}))`;
            yield boundary.end();
            yield utils_1.endOfLine;
        }
    }
}
function* generateIdentifier(options, ctx, prop) {
    const rawName = 'v-' + prop.name;
    const name = (0, shared_1.camelize)(rawName);
    const startOffset = prop.loc.start.offset;
    const endOffset = startOffset + rawName.length;
    const builtIn = (0, shared_1.isBuiltInDirective)(prop.name);
    const features = {
        ...codeFeatures_1.codeFeatures.withoutHighlightAndCompletion,
        verification: options.vueCompilerOptions.checkUnknownDirectives && !builtIn,
        // A rename writes the new name of the binding or key as it is typed, which is not a directive in
        // the template (`vFoo` for `v-foo`); the template use is left to the user instead.
        navigation: { shouldRename: () => false },
    };
    const nameCodes = (0, camelized_1.generateCamelized)(rawName, 'template', startOffset, features);
    const local = options.localDirectives.has(name);
    const optionKey = builtIn || local ? undefined : resolveOptionKey(options, ctx, prop.name, name);
    // Like `@vue/compiler-sfc`, a directive refers to the setup binding of its name; reading the binding
    // like a template expression does links the directive to it.
    if (local) {
        yield* (0, interpolation_1.generateIdentifier)(options, ctx, nameCodes, name, 'template', startOffset, endOffset);
    }
    // A directive that resolves to a key the `directives` option lists is read by that key: a type that renames the
    // keys into the names of the template would be a key-remapping mapped type, whose properties TypeScript links
    // to no declaration, so references and definitions would not link the directive to its key.
    else if (optionKey !== undefined) {
        const boundary = yield* boundary_1.Boundary.start('template', startOffset, endOffset, codeFeatures_1.codeFeatures.verification);
        yield names_1.names.directivesOption;
        const quoted = !utils_1.identifierRE.test(optionKey);
        yield quoted ? `[` : `.`;
        const key = yield* boundary_1.Boundary.start('template', startOffset, endOffset, features);
        yield quoted ? JSON.stringify(optionKey) : optionKey;
        yield key.end();
        if (quoted) {
            yield `]`;
        }
        yield boundary.end();
    }
    else {
        const boundary = yield* boundary_1.Boundary.start('template', startOffset, endOffset, codeFeatures_1.codeFeatures.verification);
        yield names_1.names.directives;
        yield `.`;
        yield* nameCodes;
        yield boundary.end();
    }
    if (!builtIn) {
        ctx.accessVariable('template', name, startOffset, false, rawName);
    }
}
/**
 * The key of the `directives` option that the template directive `v-<name>` resolves to, when the syntax of the
 * option lists it. When a key searched before it may be one of the keys the syntax does not show, the directive is
 * left to the type of the option, from the searched keys.
 */
function resolveOptionKey(options, ctx, name, directiveName) {
    const option = options.directivesOptionKeys;
    if (!option) {
        return;
    }
    const searched = (0, assetNames_1.getAssetKeys)(name);
    for (const key of searched) {
        if (option.keys.has(key)) {
            return key;
        }
        if (!option.complete) {
            ctx.unlistedDirectives.set(directiveName, searched);
            return;
        }
    }
}
function* generateArg(options, ctx, prop, asBindingProperty = true) {
    const { arg } = prop;
    if (arg?.type === CompilerDOM.NodeTypes.SIMPLE_EXPRESSION) {
        const startOffset = arg.loc.start.offset + arg.loc.source.indexOf(arg.content);
        const getter = asBindingProperty ? undefined : yield* boundary_1.Boundary.start('template', startOffset, startOffset + arg.content.length, codeFeatures_1.codeFeatures.verification);
        if (asBindingProperty) {
            const boundary = yield* boundary_1.Boundary.start('template', startOffset, startOffset + arg.content.length, codeFeatures_1.codeFeatures.verification);
            yield `arg`;
            yield boundary.end();
            yield `: `;
        }
        else {
            yield `() => `;
        }
        if (arg.isStatic) {
            yield* (0, stringLiteralKey_1.generateStringLiteralKey)(arg.content, startOffset, codeFeatures_1.codeFeatures.all);
        }
        else {
            yield* (0, interpolation_1.generateInterpolation)(options, ctx, options.template, codeFeatures_1.codeFeatures.all, arg.content, startOffset, `(`, `)`);
        }
        if (getter) {
            yield getter.end();
        }
        yield `, `;
    }
    else if (!asBindingProperty) {
        yield `undefined, `;
    }
}
function* generateModifiers(prop, propertyName = 'modifiers', asBindingProperty = true) {
    const { modifiers } = prop;
    if (modifiers.length) {
        if (asBindingProperty) {
            const boundary = yield* boundary_1.Boundary.start('template', modifiers[0].loc.start.offset - 1, modifiers.at(-1).loc.end.offset, codeFeatures_1.codeFeatures.verification);
            yield propertyName;
            yield boundary.end();
            yield `: `;
        }
        yield `{ `;
        for (const mod of modifiers) {
            yield* (0, objectProperty_1.generateObjectProperty)(mod.content, mod.loc.start.offset, codeFeatures_1.codeFeatures.withoutHighlight);
            yield `: true, `;
        }
        yield `}, `;
    }
    else if (!asBindingProperty) {
        yield `undefined, `;
    }
}
function* generateValue(options, ctx, prop, asBindingProperty = true) {
    const { exp } = prop;
    if (exp?.type === CompilerDOM.NodeTypes.SIMPLE_EXPRESSION) {
        const boundary = yield* boundary_1.Boundary.start('template', exp.loc.start.offset, exp.loc.end.offset, codeFeatures_1.codeFeatures.verification);
        if (asBindingProperty) {
            yield `value`;
            yield boundary.end();
            yield `: `;
            yield* (0, elementProps_1.generatePropExp)(options, ctx, prop, exp);
        }
        else {
            yield `() => `;
            yield* (0, elementProps_1.generatePropExp)(options, ctx, prop, exp);
            yield boundary.end();
        }
        yield `, `;
    }
    else if (!asBindingProperty) {
        yield `undefined, `;
    }
}
//# sourceMappingURL=elementDirectives.js.map