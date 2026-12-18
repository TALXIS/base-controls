import type { IPcfReactEntryInputs } from './PcfReactEntry';

/** The PCF's `Height` input; `undefined` follows the content. */
export const getPcfHeight = (context: ComponentFramework.Context<unknown>): string | undefined =>
    (context.parameters as IPcfReactEntryInputs).Height?.raw?.trim() || undefined;

/** Whether the PCF sits on a record form whose record is not saved yet. */
export const isNewForm = (context: ComponentFramework.Context<unknown>): boolean => {
    //a home page names its table too, so only a record form counts
    return Xrm.Utility.getPageContext().input.pageType === 'entityrecord' && !getFormRecordId(context);
};

/** Whether the PCF is a table's home page. */
export const isHomePage = (context: ComponentFramework.Context<unknown>): boolean => {
    //a record in a dialog over a home page may report the page behind it
    return Xrm.Utility.getPageContext().input.pageType === 'entitylist' && !getFormRecordId(context);
};

const getFormRecordId = (context: ComponentFramework.Context<unknown>): string | undefined =>
    (context.mode as ComponentFramework.Mode & { contextInfo?: { entityId?: string } }).contextInfo?.entityId;
