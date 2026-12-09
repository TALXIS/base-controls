import { useMemo } from "react";
import { useAppTheme } from "@theme";
import { ICalloutErrorComponents, CalloutErrorComponents } from "./components";
import { getCalloutErrorStyles } from "./styles";
import { FieldName } from "./field-name";
import { ErrorMessage } from "./message";

export interface ICalloutErrorProps {
    /** The display name of the field it is about, if it is about one. */
    fieldName?: string;
    message: string;
    components?: Partial<ICalloutErrorComponents>;
}

const CalloutErrorRoot = (props: ICalloutErrorProps) => {
    const theme = useAppTheme();
    const styles = useMemo(() => getCalloutErrorStyles(theme), [theme]);
    const components = { ...CalloutErrorComponents, ...props.components };
    return components.onRender({
        className: styles.error,
        children: <>
            {props.fieldName && components.onRenderFieldName({ className: styles.fieldName, text: props.fieldName })}
            {components.onRenderMessage({ className: styles.message, text: props.message })}
        </>,
    });
};

/** One reason a record refused to save. */
export const CalloutError = Object.assign(CalloutErrorRoot, {
    /** The field's name. */
    FieldName,
    /** The message. */
    Message: ErrorMessage,
});
