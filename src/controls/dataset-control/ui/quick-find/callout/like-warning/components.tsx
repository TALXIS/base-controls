import { WarningIcon } from "./icon";
import { WarningText } from "./text";

/** What the warning's icon is handed. */
export interface IWarningIconRenderProps {
    className: string;
}

/** What the warning's text is handed. */
export interface IWarningTextRenderProps {
    className: string;
    text: string;
}

/** The replaceable pieces of the wildcard warning. */
export interface ILikeWarningComponents {
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    /** Defaults to `DatasetControl.Ui.QuickFind.Callout.LikeWarning.Icon`. */
    onRenderIcon: (props: IWarningIconRenderProps) => JSX.Element | null;
    /** Defaults to `DatasetControl.Ui.QuickFind.Callout.LikeWarning.Text`. */
    onRenderText: (props: IWarningTextRenderProps) => JSX.Element | null;
}

/** The defaults for {@link ILikeWarningComponents}. */
export const LikeWarningComponents: ILikeWarningComponents = {
    onRender: props => <div {...props} />,
    onRenderIcon: props => <WarningIcon {...props} />,
    onRenderText: props => <WarningText {...props} />,
};
