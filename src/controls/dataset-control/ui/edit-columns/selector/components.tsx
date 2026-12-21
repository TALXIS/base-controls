import { SelectorLabel } from "./label";
import { SelectorOption } from "./option";

/** What the label above the selector is handed. */
export interface ISelectorLabelRenderProps {
    className: string;
    text: string;
}

/** What one option of a picker is handed. */
export interface ISelectorOptionRenderProps<TOption> {
    className: string;
    /** The option itself. */
    option: TOption;
    /** What the option shows. */
    text: string;
    /** What the option says when pointed at. */
    tooltip: string;
}

/** The replaceable pieces of a column editor's selector. */
export interface IColumnsSelectorComponents<TOption> {
    /** What the label and the select are drawn in. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    /** Defaults to `DatasetControl.Ui.EditColumns.Selector.Label`. */
    onRenderLabel: (props: ISelectorLabelRenderProps) => JSX.Element | null;
    /** Wraps the select itself, e.g. to draw something next to it. */
    onRenderSelector: (props: { children: React.ReactNode }) => JSX.Element | null;
    /** One option; defaults to `DatasetControl.Ui.EditColumns.Selector.Option`. */
    onRenderOption: (props: ISelectorOptionRenderProps<TOption>) => JSX.Element | null;
}

/** The defaults for {@link IColumnsSelectorComponents}. */
export const ColumnsSelectorComponents: IColumnsSelectorComponents<any> = {
    onRender: props => <div {...props} />,
    onRenderLabel: props => <SelectorLabel {...props} />,
    onRenderSelector: props => <>{props.children}</>,
    onRenderOption: props => <SelectorOption {...props} />,
};
