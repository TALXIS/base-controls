import { useMemo } from "react";
import type { IOptionSet } from "@fields/option-set";
import type { IDataProvider } from "@talxis/client-libraries";
import { Grid } from "@controls/grid";
import { Select } from "../select";
import { IFilterComponents, FilterComponents } from "./components";
import { getFilterStyles } from "./styles";
import { FilterButtons } from "./buttons";
import { FilterOperator } from "./operator";
import { FilterText } from "./text";

type Reference = ComponentFramework.EntityReference;

/** What the chosen operator compares with. */
export type LookupManyFilterValueKind = 'records' | 'text' | 'none';

export interface IFilterProps {
    target?: HTMLElement;
    title: string;
    /** What the operator and text controls are drawn with. */
    context: IOptionSet['context'];
    operators: { value: number; label: string }[];
    operator: number;
    valueKind: LookupManyFilterValueKind;
    /** Searched as the user types, for the records that can be picked. */
    dataProvider?: IDataProvider;
    records: Reference[];
    text: string;
    applyText: string;
    clearText: string;
    noRecordsFoundText: string;
    loadingText: string;
    /** The accessible name of a picked record's remove button. */
    getRemoveText: (reference: Reference) => string;
    isClearDisabled: boolean;
    components?: Partial<IFilterComponents>;
    onOperatorChange: (operator: number) => void;
    onRecordsChange: (records: Reference[]) => void;
    onTextChange: (text: string) => void;
    onApply: () => void;
    onClear: () => void;
    onDismiss: () => void;
}

const FilterRoot = (props: IFilterProps) => {
    const components = { ...FilterComponents, ...props.components };
    const styles = useMemo(() => getFilterStyles(), []);

    return <Grid.Filtering.Ui.Callout anchor={props.target} title={props.title} onDismiss={props.onDismiss} components={components.callout}>
        {components.onRenderContainer({
            className: styles.root,
            children: <>
                {components.onRenderOperator({ context: props.context, operators: props.operators, operator: props.operator, onChange: props.onOperatorChange })}
                {components.onRenderValue({
                    className: styles.value,
                    children: <>
                        {props.valueKind === 'records' && <Select
                            dataProvider={props.dataProvider}
                            value={props.records}
                            autoFocus
                            noRecordsFoundText={props.noRecordsFoundText}
                            loadingText={props.loadingText}
                            getRemoveText={props.getRemoveText}
                            components={components.select}
                            placeholder='---'
                            isMenuPopup
                            onChange={props.onRecordsChange} />}
                        {props.valueKind === 'text' && components.onRenderText({ context: props.context, text: props.text, onChange: props.onTextChange })}
                    </>,
                })}
                <FilterButtons
                    applyText={props.applyText}
                    clearText={props.clearText}
                    isClearDisabled={props.isClearDisabled}
                    onApply={props.onApply}
                    onClear={props.onClear}
                    components={components.buttons} />
            </>,
        })}
    </Grid.Filtering.Ui.Callout>;
};

/** A lookup-many column's filter with an operator, its value, and Apply and Clear. */
export const Filter = Object.assign(FilterRoot, {
    /** The operators as an option set field. */
    Operator: FilterOperator,
    /** The text as a text field that takes focus. */
    Text: FilterText,
    /** The filter's Apply and Clear, with the buttons their slots draw. */
    Buttons: FilterButtons,
});
