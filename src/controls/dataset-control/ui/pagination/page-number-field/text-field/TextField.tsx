import { TextField as FluentTextField } from "@fluentui/react";
import type { IPageNumberFieldRenderProps } from "../components";

/** A numeric Fluent text field that commits on Enter or blur and cancels on Escape. */
export const TextField = (props: IPageNumberFieldRenderProps) => <FluentTextField
    className={props.className}
    value={props.text}
    ariaLabel={props.ariaLabel}
    disabled={props.disabled}
    inputMode="numeric"
    autoComplete="off"
    onChange={(_, value) => props.onTextChange(value ?? '')}
    onKeyDown={event => event.key === 'Enter' ? props.onCommit() : event.key === 'Escape' && props.onCancel()}
    onBlur={props.onCommit} />;
