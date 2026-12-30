"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getGeneric = getGeneric;
exports.isVaporComponent = isVaporComponent;
exports.generateComponent = generateComponent;
exports.getPublicPropTypes = getPublicPropTypes;
exports.hasSlotsType = hasSlotsType;
const codeFeatures_1 = require("../codeFeatures");
const names_1 = require("../names");
const utils_1 = require("../utils");
const merge_1 = require("../utils/merge");
// The type parameters of the component; the component is typed as a function when it has them.
function getGeneric({ vueCompilerOptions }, scriptSetup) {
    // Vue before 3.6 has no Vapor and compiles a `vapor` SFC as VDOM: a <script setup vapor> keeps the function type it
    // was given before Vue had a Vapor component type
    return scriptSetup.generic ?? (vueCompilerOptions.target < 3.6 && scriptSetup.attrs.vapor ? true : undefined);
}
// Vue 3.6 compiles a Vapor SFC with a <script setup> (a template-only SFC has a virtual one) into a Vapor component.
function isVaporComponent({ isVapor, vueCompilerOptions }) {
    return isVapor && vueCompilerOptions.target >= 3.6;
}
function* generateComponent(options, ctx, scriptSetup, scriptSetupRanges) {
    const isVapor = isVaporComponent(options);
    yield `(await import('${options.vueCompilerOptions.lib}')).${isVapor ? `defineVaporComponent` : `defineComponent`}({${utils_1.newLine}`;
    if (scriptSetupRanges.defineExpose) {
        yield `setup: () => ${names_1.names.exposed},${utils_1.newLine}`;
    }
    else if (isVapor) {
        // a Vapor component exposes an empty object by default, which its `setup` gives the type of
        yield `setup: () => ({}),${utils_1.newLine}`;
    }
    const emitOptionCodes = [...generateEmitsOption(options, scriptSetupRanges)];
    yield* emitOptionCodes;
    yield* generatePropsOption(options, ctx, scriptSetup, scriptSetupRanges, !!emitOptionCodes.length);
    if (isVapor) {
        // without the option, a Vapor component would take any slot
        const slotsType = hasSlotsType(options) ? getVaporSlotsType(options) : `{}`;
        yield `slots: ${(0, utils_1.asType)(slotsType, options.scriptLang)},${utils_1.newLine}`;
    }
    if (options.vueCompilerOptions.target >= 3.5
        && options.vueCompilerOptions.inferComponentDollarRefs
        && options.templateAndStyleTypes.has(names_1.names.TemplateRefs)) {
        yield `__typeRefs: ${(0, utils_1.asType)((0, utils_1.typeAliasRef)(names_1.names.TemplateRefs, options.scriptLang), options.scriptLang)},${utils_1.newLine}`;
    }
    if (options.vueCompilerOptions.target >= 3.5
        && options.vueCompilerOptions.inferComponentDollarEl
        && options.templateAndStyleTypes.has(names_1.names.RootEl)) {
        yield `__typeEl: ${(0, utils_1.asType)((0, utils_1.typeAliasRef)(names_1.names.RootEl, options.scriptLang), options.scriptLang)},${utils_1.newLine}`;
    }
    yield `})`;
}
function* generateEmitsOption(options, scriptSetupRanges) {
    const typeCodes = options.vueCompilerOptions.target >= 3.5
        && !scriptSetupRanges.defineEmits?.arg
        && !scriptSetupRanges.defineEmits?.hasUnionTypeArg
        ? [...generateTypeEmitsOption(options, scriptSetupRanges)]
        : [];
    const runtimeCodes = !typeCodes.length
        ? [...generateRuntimeEmitsOption(options, scriptSetupRanges)]
        : [];
    if (typeCodes.length) {
        yield `__typeEmits: ${(0, utils_1.asType)(typeCodes.join(` & `), options.scriptLang)},${utils_1.newLine}`;
    }
    else if (runtimeCodes.length) {
        yield `emits: `;
        yield* (0, merge_1.generateSpreadMerge)(...runtimeCodes);
        yield `,${utils_1.newLine}`;
    }
}
function* generateTypeEmitsOption(options, scriptSetupRanges) {
    if (scriptSetupRanges.defineModel.length) {
        yield (0, utils_1.typeAliasRef)(names_1.names.ModelEmit, options.scriptLang);
    }
    if (scriptSetupRanges.defineEmits?.typeArg) {
        yield names_1.names.Emit;
    }
}
function* generateRuntimeEmitsOption(options, scriptSetupRanges) {
    if (scriptSetupRanges.defineModel.length) {
        yield (0, utils_1.asType)(`${names_1.names.NormalizeEmits}<typeof ${names_1.names.modelEmit}>`, options.scriptLang);
    }
    if (scriptSetupRanges.defineEmits) {
        yield (0, utils_1.asType)(`${names_1.names.NormalizeEmits}<typeof ${scriptSetupRanges.defineEmits.name ?? names_1.names.emit}>`, options.scriptLang);
    }
}
function* generatePropsOption(options, ctx, scriptSetup, scriptSetupRanges, hasEmitsOption) {
    const typeCodes = options.vueCompilerOptions.target >= 3.5 && !scriptSetupRanges.defineProps?.arg
        ? [...generateTypePropsOption(options, scriptSetup, scriptSetupRanges, hasEmitsOption)]
        : [];
    // the instance type of a component gives the props that have defaults through the runtime option, also next to
    // `__typeProps`
    const runtimeCodes = ctx.propDefaults || !typeCodes.length
        ? [...generateRuntimePropsOption(options, ctx, scriptSetup, scriptSetupRanges, hasEmitsOption, !!typeCodes.length)]
        : [];
    if (typeCodes.length) {
        yield `__typeProps: `;
        yield* (0, merge_1.generateSpreadMerge)(...typeCodes);
        yield `,${utils_1.newLine}`;
    }
    if (runtimeCodes.length) {
        yield `props: `;
        yield* (0, merge_1.generateSpreadMerge)(...runtimeCodes);
        yield `,${utils_1.newLine}`;
    }
}
function* generateTypePropsOption(options, scriptSetup, scriptSetupRanges, hasEmitsOption) {
    if (options.templateAndStyleTypes.has(names_1.names.InheritedAttrs)) {
        yield (0, utils_1.asType)(getInheritedAttrsType(options, scriptSetup, scriptSetupRanges, hasEmitsOption), options.scriptLang);
    }
    const publicTypes = getPublicPropTypes(options, scriptSetup, scriptSetupRanges);
    if (publicTypes.length) {
        yield (0, utils_1.asType)(publicTypes.join(` & `), options.scriptLang);
    }
}
function* generateRuntimePropsOption(options, ctx, scriptSetup, scriptSetupRanges, hasEmitsOption, hasTypeProps) {
    if (!hasTypeProps && options.templateAndStyleTypes.has(names_1.names.InheritedAttrs)) {
        const attrsType = getInheritedAttrsType(options, scriptSetup, scriptSetupRanges, hasEmitsOption);
        const propsType = ctx.localTypes.TypePropsToOption(`${names_1.names.PickNotAny}<${ctx.localTypes.OmitIndexSignature(attrsType)}, {}>`);
        yield (0, utils_1.asType)(propsType, options.scriptLang);
    }
    // a runtime `defineProps` argument alone types the props of a 3.6 component, but not its models
    const publicTypes = !hasTypeProps
        && (options.vueCompilerOptions.target < 3.6
            || (scriptSetupRanges.defineModel.length && scriptSetupRanges.defineProps?.arg))
        ? getPublicPropTypes(options, scriptSetup, scriptSetupRanges)
        : [];
    if (publicTypes.length) {
        yield (0, utils_1.asType)(ctx.localTypes.TypePropsToOption(publicTypes.join(` & `)), options.scriptLang);
    }
    if (scriptSetupRanges.defineProps?.arg) {
        const { arg } = scriptSetupRanges.defineProps;
        yield* (0, utils_1.generateSfcBlockSection)(scriptSetup, arg.start, arg.end, codeFeatures_1.codeFeatures.navigation);
    }
    // last, so that a prop with a default takes its option from it
    if (ctx.propDefaults) {
        const { props, defaults } = ctx.propDefaults;
        yield (0, utils_1.asType)(ctx.localTypes.WithDefaults(props.join(' & '), defaults.join(' & ')), options.scriptLang);
    }
}
// A declared prop or emit is not an attribute. Merged into the props option next to the declared props, an
// optional attribute of the same name would otherwise widen the declared prop into a union of both types.
function getInheritedAttrsType(options, scriptSetup, scriptSetupRanges, hasEmitsOption) {
    const inheritedAttrs = (0, utils_1.typeAliasRef)(names_1.names.InheritedAttrs, options.scriptLang);
    const declared = [
        ...hasEmitsOption ? [(0, utils_1.typeAliasRef)(names_1.names.EmitProps, options.scriptLang)] : [],
        ...getPublicPropTypes(options, scriptSetup, scriptSetupRanges),
    ].map(type => `keyof ${type}`);
    return declared.length
        ? `Omit<${inheritedAttrs}, ${declared.join(` | `)}>`
        : inheritedAttrs;
}
// Vue types a Vapor slot as returning a block, which the slots of `defineSlots` need not return (`(): unknown`): a slots
// type with one such slot fails `defineVaporComponent`, and the component falls back to taking any slot. A parent is
// checked against the names and the props of the slots only, so such slots take Vue's return type instead.
function getVaporSlotsType({ vueCompilerOptions, scriptLang }) {
    const slots = (0, utils_1.typeAliasRef)(names_1.names.Slots, scriptLang);
    const lib = vueCompilerOptions.lib;
    return `${slots} extends Record<string, import('${lib}').VaporSlot> ? ${slots}`
        + ` : { [K in keyof ${slots}]: ${slots}[K] extends ((...args: infer A) => any) | undefined`
        + ` ? (...args: A) => import('${lib}').Block : ${slots}[K] }`;
}
/**
 * The types of the public props of a script setup component, each a name, which its props option or, when it is
 * generic, the result of its setup intersects. None when its runtime `defineProps` argument alone types the props.
 */
function getPublicPropTypes(options, scriptSetup, scriptSetupRanges) {
    const { vueCompilerOptions, scriptLang } = options;
    const { defineProps, defineModel } = scriptSetupRanges;
    // a runtime `defineProps` argument alone types the props of a 3.6 component that is not generic and has no models
    if (vueCompilerOptions.target >= 3.6 && defineProps?.arg && !defineModel.length && !getGeneric(options, scriptSetup)) {
        return [];
    }
    return [
        ...vueCompilerOptions.jsxSlots && hasSlotsType(options) ? [(0, utils_1.typeAliasRef)(names_1.names.ChildrenProp, scriptLang)] : [],
        ...defineProps?.typeArg ? [names_1.names.Props] : [],
        ...defineModel.length ? [(0, utils_1.typeAliasRef)(names_1.names.ModelProps, scriptLang)] : [],
    ];
}
function hasSlotsType(options) {
    return !!(options.scriptSetupRanges?.defineSlots
        || options.templateAndStyleTypes.has(names_1.names.Slots));
}
//# sourceMappingURL=component.js.map