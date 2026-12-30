import type { IRBlock } from '../../types';
/**
 * Puts a `@ts-ignore` before each line of the code: a directive covers one line, and the lines cannot be
 * joined, as their breaks end `//` comments and statements.
 */
export declare function ignoreEachLine(ts: typeof import('typescript'), block: IRBlock, code: string): string;
