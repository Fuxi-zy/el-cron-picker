import { DescriptionProps } from "./description.js";
import * as _$vue from "vue";

//#region ../../packages/components/descriptions/src/description.vue.d.ts
declare const __VLS_template: () => {
  __VLS_Slots: {
    title?: (props: {}) => any;
  } & {
    extra?: (props: {}) => any;
  };
};
type __VLS_Slots = ReturnType<typeof __VLS_template>['__VLS_Slots'];
declare const __VLS_base: _$vue.DefineComponent<DescriptionProps, {}, {}, {}, {}, _$vue.ComponentOptionsMixin, _$vue.ComponentOptionsMixin, {}, string, _$vue.PublicProps, Readonly<DescriptionProps> & Readonly<{}>, {
  title: string;
  direction: "horizontal" | "vertical";
  column: number;
  extra: string;
}, {}, {}, {}, string, _$vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
type __VLS_WithSlots<T, S> = T & {
  new (): {
    $slots: S;
  };
};
//#endregion
export { _default as default };