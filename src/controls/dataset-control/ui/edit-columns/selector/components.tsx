import { Label } from "@fluentui/react";
import { TooltipHost } from "@ui";

/** What the label above the selector is handed. */
export interface IDatasetControlUiEditColumnsSelectorLabelRenderProps {
    className: string;
    text: string;
}

/** What one option of a picker is handed. */
export interface IDatasetControlUiEditColumnsSelectorOptionRenderProps<TOption> {
    className: string;
    /** The option itself. */
    option: TOption;
    /** What the option shows. */
    text: string;
    /** What the option says when pointed at. */
    tooltip: string;
}

/** The replaceable pieces of a column editor's selector. */
export interface IDatasetControlUiEditColumnsSelectorComponents<TOption> {
    /** What the label and the select are drawn in. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    onRenderLabel: (props: IDatasetControlUiEditColumnsSelectorLabelRenderProps) => JSX.Element | null;
    /** Wraps the select itself, e.g. to draw something next to it. */
    onRenderSelector: (props: { children: React.ReactNode }) => JSX.Element | null;
    /** One option, e.g. with commands after its text. */
    onRenderOption: (props: IDatasetControlUiEditColumnsSelectorOptionRenderProps<TOption>) => JSX.Element | null;
}

/** The defaults for {@link IDatasetControlUiEditColumnsSelectorComponents}. */
export const DatasetControlUiEditColumnsSelectorComponents: IDatasetControlUiEditColumnsSelectorComponents<any> = {
    onRender: props => <div {...props} />,
    onRenderLabel: props => <Label className={props.className}>{props.text}</Label>,
    onRenderSelector: props => <>{props.children}</>,
    onRenderOption: props => <TooltipHost content={props.tooltip}><div className={props.className}>{props.text}</div></TooltipHost>,
};
