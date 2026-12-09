import { useMemo } from "react";
import type { IOptionSet } from "@fields/option-set";
import type { IDataProvider } from "@talxis/client-libraries";
import { FilteringUi } from "@controls/grid";
import { LookupManyUiSelect } from "../lookup-many-select";
import { ILookupManyUiFilterComponents, LookupManyUiFilterComponents } from "./components";
import { getLookupManyUiFilterStyles } from "./styles";
import { LookupManyUiFilterButtons } from "./buttons";

type Reference = ComponentFramework.EntityReference;

/** What the chosen operator compares with. */
export type LookupManyFilterValueKind = 'records' | 'text' | 'none';

export interface ILookupManyUiFilterProps {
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
    components?: Partial<ILookupManyUiFilterComponents>;
    onOperatorChange: (operator: number) => void;
    onRecordsChange: (records: Reference[]) => void;
    onTextChange: (text: string) => void;
    onApply: () => void;
    onClear: () => void;
    onDismiss: () => void;
}

/** A lookup-many column's filter with an operator, its value, and Apply and Clear. */
export const LookupManyUiFilter = (props: ILookupManyUiFilterProps) => {
    const components = { ...LookupManyUiFilterComponents, ...props.components };
    const styles = useMemo(() => getLookupManyUiFilterStyles(), []);

    return <FilteringUi.Callout anchor={props.target} title={props.title} onDismiss={props.onDismiss} components={components.callout}>
        {components.onRenderContainer({
            className: styles.root,
            children: <>
                {components.onRenderOperator({ context: props.context, operators: props.operators, operator: props.operator, onChange: props.onOperatorChange })}
                {components.onRenderValue({
                    className: styles.value,
                    children: <>
                        {props.valueKind === 'records' && <LookupManyUiSelect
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
                <LookupManyUiFilterButtons
                    applyText={props.applyText}
                    clearText={props.clearText}
                    isClearDisabled={props.isClearDisabled}
                    onApply={props.onApply}
                    onClear={props.onClear}
                    components={components.buttons} />
            </>,
        })}
    </FilteringUi.Callout>;
};
