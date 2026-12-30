import type { ScriptRanges } from '../../parsers/scriptRanges';
import type { ScriptSetupRanges } from '../../parsers/scriptSetupRanges';
import type { Code, IRScript, IRScriptSetup, VueCompilerOptions } from '../../types';
export interface ScriptCodegenOptions {
    typescript: typeof import('typescript');
    vueCompilerOptions: VueCompilerOptions;
    script: IRScript | undefined;
    scriptSetup: IRScriptSetup | undefined;
    /** The SFC is Vapor: by `vapor` on a block or by the `vapor` option, as Vue's compiler decides it. */
    isVapor: boolean;
    fileName: string;
    scriptLang: string;
    scriptRanges: ScriptRanges | undefined;
    scriptSetupRanges: ScriptSetupRanges | undefined;
    templateAndStyleTypes: Set<string>;
    templateAndStyleCodes: Code[];
    styleModulesCodes: Code[];
    /** Type queries that link template and style reads of shadowed bindings back to the setup bindings. */
    templateAndStyleBindingReferences: Code[];
    setupBindings: Set<string>;
    localComponents: Set<string>;
    localDirectives: Set<string>;
    templateUnlistedDirectives: Map<string, string[]>;
    dotValueBindings: Set<string>;
}
export { generate as generateScript };
declare function generate(options: ScriptCodegenOptions): {
    generatedTypes: Set<string>;
    propDefaults: {
        props: string[];
        defaults: string[];
    } | undefined;
    localTypes: {
        generate: () => Generator<string, void, unknown>;
        readonly PrettifyLocal: (type: string) => string;
        readonly WithDefaults: (props: string, defaults: string) => string;
        readonly WithSlots: (component: string, slots: string) => string;
        readonly PropsChildren: (slots: string) => string;
        readonly TypePropsToOption: (props: string) => string;
        readonly OmitIndexSignature: (type: string) => string;
    };
    inlayHints: import("../inlayHints").InlayHintInfo[];
    codes: Code[];
};
