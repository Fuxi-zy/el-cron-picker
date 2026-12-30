import { ListType, UploadFile, UploadFiles } from "./upload.js";
import { UploadListProps } from "./upload-list.js";
import * as _$vue from "vue";

//#region ../../packages/components/upload/src/upload-list.vue.d.ts
declare const __VLS_template: () => {
  __VLS_Slots: {
    default?: (props: {
      file: UploadFile;
      index: number;
    }) => any;
  } & {
    append?: (props: {}) => any;
  };
};
type __VLS_Slots = ReturnType<typeof __VLS_template>['__VLS_Slots'];
declare const __VLS_base: _$vue.DefineComponent<UploadListProps, {}, {}, {}, {}, _$vue.ComponentOptionsMixin, _$vue.ComponentOptionsMixin, {
  remove: (file: UploadFile) => void;
}, string, _$vue.PublicProps, Readonly<UploadListProps> & Readonly<{
  onRemove?: ((file: UploadFile) => any) | undefined;
}>, {
  disabled: boolean;
  listType: ListType;
  files: UploadFiles;
  handlePreview: (uploadFile: UploadFile) => void;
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