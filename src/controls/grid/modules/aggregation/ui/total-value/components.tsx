import { ValueText } from "./value";
import { ValueLabel } from "./label";
/** What a piece of a total is handed. */
export interface ITotalValueTextRenderProps {
    className: string;
    text?: string;
}

/** The replaceable pieces of what a total reads as. */
export interface ITotalValueComponents {
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    /** Drawn only with a label; defaults to `Grid.Aggregation.Ui.TotalValue.Label`. */
    onRenderLabel: (props: ITotalValueTextRenderProps) => JSX.Element | null;
    /** The total, formatted; defaults to `Grid.Aggregation.Ui.TotalValue.Value`. */
    onRenderValue: (props: ITotalValueTextRenderProps) => JSX.Element | null;
}

/** The defaults for {@link ITotalValueComponents}. */
export const TotalValueComponents: ITotalValueComponents = {
    onRender: props => <div {...props} />,
    onRenderLabel: props => <ValueLabel {...props} />,
    onRenderValue: props => <ValueText {...props} />,
};
