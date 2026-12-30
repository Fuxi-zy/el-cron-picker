import { RowProps } from "./row.js";
import * as _$vue from "vue";

//#region ../../packages/components/row/src/row.vue.d.ts
declare const __VLS_template: () => {
  __VLS_Slots: {
    default?: (props: {}) => any;
  };
};
type __VLS_Slots = ReturnType<typeof __VLS_template>['__VLS_Slots'];
declare const __VLS_base: _$vue.DefineComponent<RowProps, {}, {}, {}, {}, _$vue.ComponentOptionsMixin, _$vue.ComponentOptionsMixin, {}, string, _$vue.PublicProps, Readonly<RowProps> & Readonly<{}>, {
  tag: string;
  justify: "center" | "space-around" | "space-between" | "space-evenly" | "end" | "start";
  gutter: number;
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