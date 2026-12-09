import { SelectorFrame } from './record-selector/frame';
import { SelectorList } from './record-selector/list';

export type { ISelectorFrameParts } from './record-selector/frame';
export type { IRecordListItem } from './record-selector/list';

export const TemplatesUi = {
    /** What a record selector is drawn from. */
    RecordSelector: {
        /** The fixed-size box a record selector's search, list and paging are drawn in. */
        Frame: SelectorFrame,
        /** A virtualized list of records, each a button that picks it, with the `Window` and `Record` its slots draw. */
        List: SelectorList,
    },
};

/** What the templates module draws, with no runtime behind it. */
export type ITemplatesUi = typeof TemplatesUi;
