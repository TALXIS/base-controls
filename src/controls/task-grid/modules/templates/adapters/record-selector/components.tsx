import type { ISelectorFrameComponents } from "../../ui/record-selector/frame";
import type { ISelectorListComponents } from "../../ui/record-selector/list";

/** The replaceable pieces of {@link RecordSelector}, by the part they belong to. */
export interface IRecordSelectorComponents {
    frame?: Partial<ISelectorFrameComponents>;
    list?: Partial<ISelectorListComponents>;
}
