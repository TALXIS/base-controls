import { Pill } from './pill';
import { Pills } from './pills';
import { Select } from './select';
import { EditorPopup } from './editor-popup';
import { Filter } from './filter';

export type { LookupManyFilterValueKind } from './filter';

export const LookupManyUi = {
    /** One record of a lookup-many value, with its `Colorful` and `Person` appearances. */
    Pill,
    /** A lookup-many value on one line, with the `Overflow` its slot draws. */
    Pills,
    /** A multi-record picker over any provider, with the pieces its slots draw and its option appearances. */
    Select,
    /** A popup cell editor's box, kept inside the grid. */
    EditorPopup,
    /** A lookup-many column's filter with an operator, its value, and Apply and Clear. */
    Filter,
};

/** What the lookup-many module draws, with no runtime behind it. */
export type ILookupManyUi = typeof LookupManyUi;
