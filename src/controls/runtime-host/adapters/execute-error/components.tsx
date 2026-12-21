import { IErrorDialogProps } from "../../ui/error-dialog";
import { RuntimeHostUi } from "../../ui";

export interface IExecuteErrorComponents {
    /** How the failures of `execute` are shown; defaults to `RuntimeHost.Ui.ErrorDialog`. */
    onRender: (props: IErrorDialogProps) => JSX.Element | null;
}

/** The defaults for {@link IExecuteErrorComponents}. */
export const ExecuteErrorComponents: IExecuteErrorComponents = {
    onRender: props => <RuntimeHostUi.ErrorDialog {...props} />,
};
