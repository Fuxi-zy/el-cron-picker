import type { ScriptSetupRanges } from '../../parsers/scriptSetupRanges';
import type { Code, IRScriptSetup } from '../../types';
import type { ScriptCodegenContext } from './context';
import type { ScriptCodegenOptions } from './index';
export declare function getGeneric({ vueCompilerOptions }: ScriptCodegenOptions, scriptSetup: IRScriptSetup): import("../../types").IRAttr | undefined;
export declare function isVaporComponent({ isVapor, vueCompilerOptions }: ScriptCodegenOptions): boolean;
export declare function generateComponent(options: ScriptCodegenOptions, ctx: ScriptCodegenContext, scriptSetup: IRScriptSetup, scriptSetupRanges: ScriptSetupRanges): Generator<Code>;
/**
 * The types of the public props of a script setup component, each a name, which its props option or, when it is
 * generic, the result of its setup intersects. None when its runtime `defineProps` argument alone types the props.
 */
export declare function getPublicPropTypes(options: ScriptCodegenOptions, scriptSetup: IRScriptSetup, scriptSetupRanges: ScriptSetupRanges): string[];
export declare function hasSlotsType(options: ScriptCodegenOptions): boolean;
