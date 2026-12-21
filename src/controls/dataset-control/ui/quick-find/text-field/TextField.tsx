import { TextField as LegacyTextField } from "@legacy";
import type { ITextFieldRenderProps } from "../components";

/** A text field with a search button, and a clear button while there is a query. */
export const TextField = (props: ITextFieldRenderProps) => <LegacyTextField
    className={props.className}
    value={props.text}
    placeholder={props.placeholder}
    disabled={props.disabled}
    autoFocus={props.autoFocus}
    onClick={() => props.onClick()}
    onBlur={() => props.onBlur()}
    onChange={(_, value) => props.onTextChange(value ?? '')}
    onKeyUp={event => event.key === 'Enter' && props.onSearch()}
    deleteButtonProps={props.onClear ? { key: 'clear', iconProps: { iconName: 'Cancel' }, onClick: () => props.onClear!() } : undefined}
    suffixItems={[{ key: 'search', iconProps: { iconName: 'Search' }, onClick: () => props.onSearch() }]} />;
