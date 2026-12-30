import { IconPropType } from "../../../utils/vue/icon.js";
import { CollapseItemProps } from "./collapse-item.js";
import * as _$vue from "vue";

//#region ../../packages/components/collapse/src/collapse-item.vue.d.ts
declare const __VLS_template: () => {
  __VLS_Slots: {
    title?: (props: {
      isActive: boolean | undefined;
    }) => any;
  } & {
    icon?: (props: {
      isActive: boolean | undefined;
    }) => any;
  } & {
    default?: (props: {}) => any;
  };
};
type __VLS_Slots = ReturnType<typeof __VLS_template>['__VLS_Slots'];
declare const __VLS_base: _$vue.DefineComponent<CollapseItemProps, {
  /** @description current collapse-item whether active */isActive: _$vue.ComputedRef<boolean | undefined>;
}, {}, {}, {}, _$vue.ComponentOptionsMixin, _$vue.ComponentOptionsMixin, {}, string, _$vue.PublicProps, Readonly<CollapseItemProps> & Readonly<{}>, {
  title: string;
  icon: IconPropType;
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