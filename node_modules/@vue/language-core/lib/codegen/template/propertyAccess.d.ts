import type { Code, VueCodeInformation } from '../../types';
/** The access of a property whose name the template writes, like a tag name or a static slot name. */
export declare function generatePropertyAccess(code: string, offset: number, features: VueCodeInformation): Generator<Code>;
