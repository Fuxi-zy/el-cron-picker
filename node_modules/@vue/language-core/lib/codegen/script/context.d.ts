import type { InlayHintInfo } from '../inlayHints';
import type { ScriptCodegenOptions } from './index';
export type ScriptCodegenContext = ReturnType<typeof createScriptCodegenContext>;
export declare function createScriptCodegenContext(options: ScriptCodegenOptions): {
    generatedTypes: Set<string>;
    /**
     * The types of the props that have defaults, and of the objects whose properties are those defaults as the
     * `default` option of a prop takes them.
     */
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
    inlayHints: InlayHintInfo[];
};
