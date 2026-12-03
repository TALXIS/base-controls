import { Check } from "@fluentui/react";
import type { IUiCheckboxRenderProps } from "@ui";

/** What the completion checkbox's button is handed. */
export interface IChecklistUiCompletionCheckboxRenderProps extends IUiCheckboxRenderProps {
    /** Its tooltip. */
    title: string;
    children: React.ReactNode;
}

/** What the check is handed. */
export interface IChecklistUiCompletionCheckboxCheckRenderProps {
    className: string;
    checked: boolean;
    /** Whether the user just ticked it, so it pops. */
    isPopping: boolean;
}

/** The replaceable pieces of the completion checkbox. */
export interface IChecklistUiCompletionCheckboxComponents {
    onRender: (props: IChecklistUiCompletionCheckboxRenderProps) => JSX.Element | null;
    onRenderCheck: (props: IChecklistUiCompletionCheckboxCheckRenderProps) => JSX.Element | null;
}

/** The defaults for {@link IChecklistUiCompletionCheckboxComponents}. */
export const ChecklistUiCompletionCheckboxComponents: IChecklistUiCompletionCheckboxComponents = {
    onRender: props => <button
        type="button"
        role="checkbox"
        aria-checked={props.checked}
        aria-label={props.ariaLabel}
        title={props.title}
        disabled={props.disabled}
        className={props.className}
        onClick={() => props.onToggle()}>
        {props.children}
    </button>,
    onRenderCheck: props => <Check className={props.className} checked={props.checked} />,
};
