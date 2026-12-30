import type { SFCBlock, SFCParseResult } from '@vue/compiler-sfc';
declare module '@vue/compiler-sfc' {
    interface SFCDescriptor {
        comments: string[];
        vapor?: boolean;
    }
}
export declare function parse(source: string): SFCParseResult;
/**
 * `@vue/compiler-sfc` drops a block other than `<template>` that holds only whitespace and has no `src`
 * (`ignoreEmpty`, on by default), so the compiled component does not have it.
 */
export declare function isIgnoredEmptyBlock(block: SFCBlock): boolean;
