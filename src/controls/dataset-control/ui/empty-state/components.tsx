import { StateIcon } from "./icon";
import { StateText } from "./text";

/** What the empty state's icon is handed. */
export interface IStateIconRenderProps {
    className: string;
}

/** What the empty state's message is handed. */
export interface IStateTextRenderProps {
    className: string;
    text: string;
}

/** The replaceable pieces of the empty state. */
export interface IEmptyStateComponents {
    /** What the icon and the message are drawn in. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    /** What is drawn above the message; defaults to `DatasetControl.Ui.EmptyState.Icon`. */
    onRenderIcon: (props: IStateIconRenderProps) => JSX.Element | null;
    /** What says there is nothing to show; defaults to `DatasetControl.Ui.EmptyState.Text`. */
    onRenderText: (props: IStateTextRenderProps) => JSX.Element | null;
}

/** The defaults for {@link IEmptyStateComponents}. */
export const EmptyStateComponents: IEmptyStateComponents = {
    onRender: props => <div {...props} />,
    onRenderIcon: props => <StateIcon {...props} />,
    onRenderText: props => <StateText {...props} />,
};
