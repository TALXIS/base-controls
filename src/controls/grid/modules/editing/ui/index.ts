import { SaveIndicator } from './record-save/indicator';
import { ErrorCallout } from './record-save/error-callout';

export const EditingUi = {
    /** What draws a record's save status, and nothing that knows which record. */
    RecordSave: {
        /** What says the record is saving or how its save went, with the pieces its slots draw. */
        Indicator: SaveIndicator,
        /** What a row says when its record refused to save, with the pieces its slots draw. */
        ErrorCallout,
    },
};

/** The editing module's parts as plain UI, with no grid behind them. */
export type IEditingUi = typeof EditingUi;
