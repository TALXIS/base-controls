import { IOptionSet, OptionSet } from "@fields/option-set";
import { TextField } from "@fields/text-field";
import type { IFilteringUiCalloutComponents } from "@controls/grid";
import type { ILookupManyUiSelectComponents } from "../lookup-many-select";
import type { ILookupManyUiFilterButtonsComponents } from "./buttons";

/** What the operator picker is handed. */
export interface ILookupManyUiFilterOperatorRenderProps {
    /** What the default field control is drawn with. */
    context: IOptionSet['context'];
    operators: { value: number; label: string }[];
    operator: number;
    onChange: (operator: number) => void;
}

/** What the text the operator compares with is handed. */
export interface ILookupManyUiFilterTextRenderProps {
    /** What the default field control is drawn with. */
    context: IOptionSet['context'];
    text: string;
    onChange: (text: string) => void;
}

/** The replaceable pieces of {@link LookupManyFilter}. */
export interface ILookupManyUiFilterComponents {
    /** Holds the operator, the value and the buttons. */
    onRenderContainer: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    onRenderOperator: (props: ILookupManyUiFilterOperatorRenderProps) => JSX.Element | null;
    /** Holds what the operator compares with. */
    onRenderValue: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    /** The text compared with, for operators that compare with text. */
    onRenderText: (props: ILookupManyUiFilterTextRenderProps) => JSX.Element | null;
    /** The callout the filter is drawn in. */
    callout?: Partial<IFilteringUiCalloutComponents>;
    /** The picker of the records compared with. */
    select?: Partial<ILookupManyUiSelectComponents>;
    /** Apply and Clear. */
    buttons?: Partial<ILookupManyUiFilterButtonsComponents>;
}

/** The defaults for {@link ILookupManyUiFilterComponents}. */
export const LookupManyUiFilterComponents: ILookupManyUiFilterComponents = {
    onRenderContainer: props => <div {...props} />,
    onRenderOperator: props => <OptionSet
        context={props.context}
        parameters={{ value: { raw: props.operator, attributes: { Options: props.operators.map(operator => ({ Value: operator.value, Label: operator.label, Color: '' })) } } as IOptionSet['parameters']['value'] }}
        onNotifyOutputChanged={outputs => outputs.value != null && props.onChange(outputs.value)} />,
    onRenderValue: props => <div {...props} />,
    onRenderText: props => <TextField
        context={props.context}
        parameters={{ value: { raw: props.text }, AutoFocus: { raw: true } }}
        onNotifyOutputChanged={outputs => props.onChange(outputs.value ?? '')} />,
};
