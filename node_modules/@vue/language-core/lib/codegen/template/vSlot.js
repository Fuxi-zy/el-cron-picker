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
exports.generateVSlot = generateVSlot;
const CompilerDOM = __importStar(require("@vue/compiler-dom"));
const collectBindings_1 = require("../../utils/collectBindings");
const codeFeatures_1 = require("../codeFeatures");
const names_1 = require("../names");
const utils_1 = require("../utils");
const boundary_1 = require("../utils/boundary");
const interpolation_1 = require("./interpolation");
const objectProperty_1 = require("./objectProperty");
const templateChild_1 = require("./templateChild");
function* generateVSlot(options, ctx, node, slotDir, ctxVar) {
    const slotVar = ctx.getInternalVariable();
    if (slotDir) {
        yield `{${utils_1.newLine}`;
        yield `const { `;
        if (slotDir.arg?.type === CompilerDOM.NodeTypes.SIMPLE_EXPRESSION && slotDir.arg.content) {
            if (slotDir.arg.isStatic) {
                yield* (0, objectProperty_1.generateObjectProperty)(slotDir.arg.content, slotDir.arg.loc.start.offset, codeFeatures_1.codeFeatures.withoutHighlight);
            }
            else {
                yield* (0, objectProperty_1.generateDynamicObjectProperty)(options, ctx, slotDir.arg, codeFeatures_1.codeFeatures.all, true);
            }
        }
        else {
            const boundary = yield* boundary_1.Boundary.start('template', slotDir.loc.start.offset, slotDir.loc.start.offset + (slotDir.rawName?.length ?? 0), codeFeatures_1.codeFeatures.withoutHighlightAndCompletion);
            yield `default`;
            yield boundary.end();
        }
    }
    else {
        yield `const { `;
        // #932: reference for implicit default slot
        const boundary = yield* boundary_1.Boundary.start('template', node.loc.start.offset, node.loc.end.offset, codeFeatures_1.codeFeatures.navigation);
        yield `default`;
        yield boundary.end();
    }
    yield `: ${slotVar} } = ${names_1.names.nonNull}(${ctxVar}.slots)${utils_1.endOfLine}`;
    const scope = ctx.scope();
    if (slotDir?.exp?.type === CompilerDOM.NodeTypes.SIMPLE_EXPRESSION) {
        const slotAst = (0, utils_1.getTypeScriptAST)(options.typescript, options.template, `(${slotDir.exp.content}) => {}`);
        yield* generateSlotParameters(options, ctx, slotAst, slotDir.exp, slotVar);
        scope.declare(...(0, collectBindings_1.collectBindingNames)(options.typescript, slotAst, slotAst));
    }
    for (const child of node.children) {
        yield* (0, templateChild_1.generateTemplateChild)(options, ctx, child);
    }
    yield* scope.end();
    if (slotDir) {
        let isStatic = true;
        if (slotDir.arg?.type === CompilerDOM.NodeTypes.SIMPLE_EXPRESSION) {
            isStatic = slotDir.arg.isStatic;
        }
        yield `}${utils_1.newLine}`;
        if (isStatic && !slotDir.arg) {
            if (slotDir.loc.source.startsWith('#') || slotDir.loc.source.startsWith('v-slot:')) {
                yield `/** @type {NonNullable<typeof ${ctxVar}['slots']>['`;
                yield [
                    '',
                    'template',
                    slotDir.loc.start.offset + (slotDir.loc.source.startsWith('#')
                        ? '#'.length
                        : 'v-slot:'.length),
                    codeFeatures_1.codeFeatures.completion,
                ];
                yield `']} */${utils_1.endOfLine}`;
            }
        }
    }
}
function* generateSlotParameters(options, ctx, ast, exp, slotVar) {
    const { typescript: ts } = options;
    const statement = ast.statements[0];
    if (!statement || !ts.isExpressionStatement(statement) || !ts.isArrowFunction(statement.expression)) {
        return;
    }
    const { expression } = statement;
    const startOffset = exp.loc.start.offset - 1;
    const types = [];
    const omit = [[0, `(`.length]];
    for (const { name, type } of expression.parameters) {
        if (type) {
            types.push([name.end, type.end]);
            omit.push([name.end, type.end]);
        }
        else {
            types.push(null);
        }
    }
    omit.push([ast.text.length - `) => {}`.length, ast.text.length]);
    yield `const [`;
    yield* (0, interpolation_1.generateInterpolation)(options, ctx, options.template, codeFeatures_1.codeFeatures.all, ast.text, startOffset, undefined, undefined, undefined, omit);
    yield `] = ${names_1.names.vSlot}(${names_1.names.nonNull}(${slotVar})`;
    if (types.some(t => t)) {
        yield `, `;
        const boundary = yield* boundary_1.Boundary.start('template', exp.loc.start.offset, exp.loc.end.offset, codeFeatures_1.codeFeatures.verification);
        yield `(`;
        for (const type of types) {
            yield `_`;
            if (type) {
                yield* (0, interpolation_1.generateInterpolation)(options, ctx, options.template, codeFeatures_1.codeFeatures.all, ast.text, startOffset, undefined, undefined, undefined, [[0, type[0]], [type[1], ast.text.length]]);
            }
            yield `, `;
        }
        yield (0, utils_1.isTsLang)(options.scriptLang) ? `) => [] as any` : `) => /** @type {any} */ ([])`;
        yield boundary.end();
    }
    yield `)${utils_1.endOfLine}`;
}
//# sourceMappingURL=vSlot.js.map