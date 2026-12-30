import { ImageViewerAction, ImageViewerProps } from "./image-viewer.js";
import * as _$vue from "vue";

//#region ../../packages/components/image-viewer/src/image-viewer.vue.d.ts
declare function toggleMode(): void;
declare function setActiveItem(index: number): void;
declare function prev(): void;
declare function next(): void;
declare function handleActions(action: ImageViewerAction, options?: {}): void;
declare const __VLS_template: () => {
  __VLS_Slots: {
    progress?: (props: {
      activeIndex: number;
      total: number;
    }) => any;
  } & {
    toolbar?: (props: {
      actions: typeof handleActions;
      prev: typeof prev;
      next: typeof next;
      reset: typeof toggleMode;
      activeIndex: number;
      setActiveItem: typeof setActiveItem;
    }) => any;
  } & {
    'viewer-error'?: (props: {
      activeIndex: number;
      src: string;
    }) => any;
  } & {
    'viewer-placeholder'?: (props: {
      activeIndex: number;
      src: string;
    }) => any;
  } & {
    default?: (props: {}) => any;
  };
};
type __VLS_Slots = ReturnType<typeof __VLS_template>['__VLS_Slots'];
declare const __VLS_base: _$vue.DefineComponent<ImageViewerProps, {
  /**
   * @description manually switch image
   */
  setActiveItem: typeof setActiveItem;
}, {}, {}, {}, _$vue.ComponentOptionsMixin, _$vue.ComponentOptionsMixin, {
  close: () => void;
  error: (evt: Event) => void;
  rotate: (deg: number) => void;
  switch: (index: number) => void;
}, string, _$vue.PublicProps, Readonly<ImageViewerProps> & Readonly<{
  onClose?: (() => any) | undefined;
  onError?: ((evt: Event) => any) | undefined;
  onRotate?: ((deg: number) => any) | undefined;
  onSwitch?: ((index: number) => any) | undefined;
}>, {
  initialIndex: number;
  infinite: boolean;
  scale: number;
  closeOnPressEscape: boolean;
  zoomRate: number;
  minScale: number;
  maxScale: number;
  urlList: string[];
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