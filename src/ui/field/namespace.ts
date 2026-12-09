import { FieldList } from './list';
import { FieldValue } from './value';
import { FieldOptionSet } from './option-set';
import { FieldDateRange } from './date-range';
import { FieldProgress } from './progress';

export const Field = {
    /** Fields one under another. */
    List: FieldList,
    /** A value with its icon and label, with the `Icon` its slot draws. */
    Value: FieldValue,
    /** One option as a tag in its colour, with the `Tag` its slot draws. */
    OptionSet: FieldOptionSet,
    /** When something runs, with how long it runs after it, with the `Icon` its slot draws. */
    DateRange: FieldDateRange,
    /** A bar filled to the progress, with the progress after it, with the `Bar` its slot draws. */
    Progress: FieldProgress,
};

/** A record's fields as read-only values, by the kind of value they show. */
export type IFieldNamespace = typeof Field;
