import { type Language } from '@volar/language-core';
import type * as ts from 'typescript';
/**
 * tsc prints the code generated for a plugin file, so the source maps it emits for one hold positions in that
 * code and, with `inlineSources`, its text. Moves each of their entries to the position in the plugin file that
 * the plugin's mappings give, leaves it without a source position where they give none, and puts in the text of
 * the plugin file. Output that no plugin file contributes to is returned as it is.
 */
export declare function transformEmittedFile(ts: typeof import('typescript'), language: Language<string>, fileName: string, text: string, sourceFiles: readonly ts.SourceFile[] | undefined): string;
