import type { VueCompilerOptions } from '../types';
export declare function getLocalTypesGenerator(vueCompilerOptions: VueCompilerOptions, lang: string): {
    generate: () => Generator<string, void, unknown>;
    readonly PrettifyLocal: (type: string) => string;
    readonly WithDefaults: (props: string, defaults: string) => string;
    readonly WithSlots: (component: string, slots: string) => string;
    readonly PropsChildren: (slots: string) => string;
    readonly TypePropsToOption: (props: string) => string;
    readonly OmitIndexSignature: (type: string) => string;
};
