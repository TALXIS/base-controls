export * from './namespace';
export type { IControlComponents, IControlRenderProps, IControlErrorRenderProps } from './adapters/control';
export type { FormSaveState } from './adapters/ribbon';
export type {
    IFormUi, TabLikeChild,
} from './ui';
export type {
    IXrmFormNamespace, IXrmFormParts, IXrmFormProps, IXrmFormComponents, IXrmFormLoadResult, IOnXrmFormReadyParameters,
    IXrmFormContext, IXrmDataContext, IXrmUiContext, IXrmEntityContext, IXrmAttributeContext, IXrmControlContext, IXrmTabContext, IXrmSectionContext,
} from './modules/xrm-form';
export * from './interfaces';
export * from './hooks';
export * from './labels';
export * from './runtime/createMemoryRecord';
