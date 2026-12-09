import type { ICompletionCheckboxRenderProps } from "../components";

/** A button with the checkbox role. */
export const CheckboxButton = (props: ICompletionCheckboxRenderProps) => <button
    type="button"
    role="checkbox"
    aria-checked={props.checked}
    aria-label={props.ariaLabel}
    title={props.title}
    disabled={props.disabled}
    className={props.className}
    onClick={() => props.onToggle()}>
    {props.children}
    </button>;
