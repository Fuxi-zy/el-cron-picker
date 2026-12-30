import type * as ts from 'typescript';
export declare function run(tscPath?: string): void;
/**
 * Identifies vue-tsc and the resolved `vueCompilerOptions` of a project, for build info to be discarded when
 * either changes. Absolute paths are left out, so that build info stays valid in another checkout.
 */
export declare function getLanguagePluginsVersion(ts: typeof import('typescript'), options: ts.CompilerOptions): string;
