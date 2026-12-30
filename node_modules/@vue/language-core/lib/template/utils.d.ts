import { type ElementNode, type NodeTransform, type RootNode, type SourceLocation, type StructuralDirectiveTransform } from '@vue/compiler-dom';
export declare function createStructuralDirectiveTransform(name: string | RegExp, fn: StructuralDirectiveTransform): NodeTransform;
export declare function cloneLoc(loc: SourceLocation): SourceLocation;
/**
 * Gives every element the location of its content, from the end of its start tag to the end of its last child, as the
 * parser does for the root blocks of an SFC only. It is taken before the transforms, which remove `v-if` and `v-for`
 * from the props and replace children by nodes whose locations no longer show where the content ends.
 */
export declare function setInnerLocs(parent: RootNode | ElementNode, source: string): void;
