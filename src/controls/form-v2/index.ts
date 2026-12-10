import type * as FormV2Namespace from './namespace';

export * as FormV2 from './namespace';
/** The parts of the form, attached to the form itself. */
export type IFormV2Parts = Omit<typeof FormV2Namespace, 'Root'>;
/** Loads the record through `onLoad` and holds every part of the form. */
export type IFormV2Namespace = typeof FormV2Namespace;
export type { IFormV2Props, IFormV2Components } from './FormV2';
export type { IForm, IFormEvents, IFormLoadResult as IFormV2LoadResult, IFormValidation, IFormSaveRequest, FormSaveBlocker, IFormPartMap, IFormModuleMap, IFormModule } from './runtime/interfaces';
export type { ITab, ITabEvents } from './adapters/tab/Tab';
export type { ITabs, ITabsEvents } from './adapters/tabs/Tabs';
export type { ISection, ISectionEvents } from './adapters/section/Section';
export type { ISections } from './adapters/section/Sections';
export type { IFormControl, IFormControlEvents } from './adapters/control/Control';
export type { IControls } from './adapters/control/Controls';
export { useFormV2 } from './adapters/root';
export type {
    IFormV2Ui, IFormV2UiLayoutBreakpoints,
} from './ui';
