import { IOptionSet } from "@fields/option-set";
import type { ComponentProps } from "react";
import type { Grid } from "@controls/grid";
import type { ISelectComponents } from "../select";
import type { IFilterButtonsComponents } from "./buttons";
import { FilterOperator } from "./operator";
import { FilterText } from "./text";

/** What the operator picker is handed. */
export interface IFilterOperatorRenderProps {
    /** What the default field control is drawn with. */
    context: IOptionSet['context'];
    operators: { value: number; label: string }[];
    operator: number;
    onChange: (operator: number) => void;
}

/** What the text the operator compares with is handed. */
export interface IFilterTextRenderProps {
    /** What the default field control is drawn with. */
    context: IOptionSet['context'];
    text: string;
    onChange: (text: string) => void;
}

/** The replaceable pieces of {@link LookupManyFilter}. */
export interface IFilterComponents {
    /** Holds the operator, the value and the buttons. */
    onRenderContainer: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    /** Defaults to `TaskGrid.LookupMany.Ui.Filter.Operator`. */
    onRenderOperator: (props: IFilterOperatorRenderProps) => JSX.Element | null;
    /** Holds what the operator compares with. */
    onRenderValue: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    /** The text compared with, for operators that compare with text; defaults to `TaskGrid.LookupMany.Ui.Filter.Text`. */
    onRenderText: (props: IFilterTextRenderProps) => JSX.Element | null;
    /** The callout the filter is drawn in. */
    callout?: ComponentProps<typeof Grid.Filtering.Ui.Callout>['components'];
    /** The picker of the records compared with. */
    select?: Partial<ISelectComponents>;
    /** Apply and Clear. */
    buttons?: Partial<IFilterButtonsComponents>;
}

/** The defaults for {@link IFilterComponents}. */
export const FilterComponents: IFilterComponents = {
    onRenderContainer: props => <div {...props} />,
    onRenderOperator: props => <FilterOperator {...props} />,
    onRenderValue: props => <div {...props} />,
    onRenderText: props => <FilterText {...props} />,
};
