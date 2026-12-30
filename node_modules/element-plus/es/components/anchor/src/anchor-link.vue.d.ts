import { AnchorLinkProps } from "./anchor-link.js";
import * as _$vue from "vue";

//#region ../../packages/components/anchor/src/anchor-link.vue.d.ts
declare const __VLS_template: () => {
  __VLS_Slots: {
    default?: (props: {}) => any;
  } & {
    'sub-link'?: (props: {}) => any;
  };
};
type __VLS_Slots = ReturnType<typeof __VLS_template>['__VLS_Slots'];
declare const __VLS_base: _$vue.DefineComponent<AnchorLinkProps, {}, {}, {}, {}, _$vue.ComponentOptionsMixin, _$vue.ComponentOptionsMixin, {}, string, _$vue.PublicProps, Readonly<AnchorLinkProps> & Readonly<{}>, {}, {}, {}, {}, string, _$vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
type __VLS_WithSlots<T, S> = T & {
  new (): {
    $slots: S;
  };
};
//#endregion
export { _default as default };