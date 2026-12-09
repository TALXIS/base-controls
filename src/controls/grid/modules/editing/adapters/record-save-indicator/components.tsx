import type { ICellContainerComponents } from "../../../../ui/cell/container";
import type { ISaveIndicatorComponents } from "../../ui/record-save/indicator";
import type { IErrorCalloutComponents } from "../../ui/record-save/error-callout";

/** The replaceable pieces a record's save status is drawn with, by the part they belong to. */
export interface IRecordSaveIndicatorComponents {
    /** The element the indicator is drawn in, where it is drawn in a cell of its own. */
    container?: Partial<ICellContainerComponents>;
    indicator?: Partial<ISaveIndicatorComponents>;
    errorCallout?: Partial<IErrorCalloutComponents>;
}
