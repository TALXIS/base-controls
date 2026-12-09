import { CheckboxCheck } from "./check";
import { CheckboxButton } from "./button";
import type { IUiCheckboxRenderProps } from "@ui";

/** What the completion checkbox's button is handed. */
export interface ICompletionCheckboxRenderProps extends IUiCheckboxRenderProps {
    /** Its tooltip. */
    title: string;
    children: React.ReactNode;
}

/** What the check is handed. */
export interface ICheckboxCheckRenderProps {
    className: string;
    checked: boolean;
    /** Whether the user just ticked it, so it pops. */
    isPopping: boolean;
}

/** The replaceable pieces of the completion checkbox. */
export interface ICompletionCheckboxComponents {
    /** Defaults to `Checklist.Ui.CompletionCheckbox.Button`. */
    onRender: (props: ICompletionCheckboxRenderProps) => JSX.Element | null;
    /** Defaults to `Checklist.Ui.CompletionCheckbox.Check`. */
    onRenderCheck: (props: ICheckboxCheckRenderProps) => JSX.Element | null;
}

/** The defaults for {@link ICompletionCheckboxComponents}. */
export const CompletionCheckboxComponents: ICompletionCheckboxComponents = {
    onRender: props => <CheckboxButton {...props} />,
    onRenderCheck: props => <CheckboxCheck {...props} />,
};
