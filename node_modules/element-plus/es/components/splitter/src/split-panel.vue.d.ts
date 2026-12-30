import { SplitterPanelProps } from "./split-panel.js";
import * as _$vue from "vue";

//#region ../../packages/components/splitter/src/split-panel.vue.d.ts
declare const __VLS_template: () => {
  __VLS_Slots: {
    default?: (props: {}) => any;
  } & {
    'start-collapsible'?: (props: {}) => any;
  } & {
    'end-collapsible'?: (props: {}) => any;
  };
};
type __VLS_Slots = ReturnType<typeof __VLS_template>['__VLS_Slots'];
declare const __VLS_base: _$vue.DefineComponent<SplitterPanelProps, {
  /** @description splitter-panel html element */splitterPanelRef: _$vue.Ref<HTMLDivElement | undefined, HTMLDivElement | undefined>;
}, {}, {}, {}, _$vue.ComponentOptionsMixin, _$vue.ComponentOptionsMixin, {
  "update:size": (value: string | number) => void;
}, string, _$vue.PublicProps, Readonly<SplitterPanelProps> & Readonly<{
  "onUpdate:size"?: ((value: string | number) => any) | undefined;
}>, {
  resizable: boolean;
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