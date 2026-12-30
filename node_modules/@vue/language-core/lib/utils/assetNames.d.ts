/**
 * The keys that a registry of directives or components is searched by for the `name` that a template uses, in order,
 * like `resolveAsset` of `@vue/runtime-core` searches them.
 */
export declare function getAssetKeys(name: string): string[];
/** A name that a template can use the registry key `key` by: its hyphenated form if `getAssetKeys` resolves it. */
export declare function getAssetName(key: string): string;
