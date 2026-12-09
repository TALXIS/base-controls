import { IPillProps, Pill } from "../pill";
import { SelectPicker } from "./picker";
import { SelectOption } from "./option";

type Reference = ComponentFramework.EntityReference;

/** What the picker is handed. */
export interface ISelectRenderProps {
    value: Reference[];
    disabled?: boolean;
    autoFocus?: boolean;
    placeholder: string;
    /** What the search starts with. */
    defaultSearchQuery?: string;
    noRecordsFoundText: string;
    loadingText: string;
    /** Draws as a field whose records open in a popup over the page. */
    isMenuPopup: boolean;
    /** Returns the records matching what the user typed. */
    search: (query: string) => Promise<Reference[]>;
    /** Gives the record's id, the same for a picked and an offered record. */
    getId: (reference: Reference) => string;
    onChange: (value: Reference[]) => void;
    /** Draws a picked record. */
    renderPill: (reference: Reference, disabled: boolean) => React.ReactNode;
    /** Draws an offered record's content. */
    renderOption: (reference: Reference) => React.ReactNode;
}

/** What an offered record's content is handed. */
export interface ISelectOptionRenderProps {
    reference: Reference;
    text: string;
}

/** The replaceable pieces of {@link LookupManySelect}. */
export interface ISelectComponents {
    /** Defaults to `TaskGrid.LookupMany.Ui.Select.Picker`. */
    onRender: (props: ISelectRenderProps) => JSX.Element | null;
    /** One picked record, handed `onRemove`; defaults to `TaskGrid.LookupMany.Ui.Pill`. */
    onRenderPill: (props: IPillProps) => JSX.Element;
    /** One offered record's content; defaults to `TaskGrid.LookupMany.Ui.Select.Option`. */
    onRenderOption: (props: ISelectOptionRenderProps) => JSX.Element;
}

/** The defaults for {@link ISelectComponents}. */
export const SelectComponents: ISelectComponents = {
    onRender: props => <SelectPicker {...props} />,
    onRenderPill: props => <Pill {...props} />,
    onRenderOption: props => <SelectOption {...props} />,
};
