import { useMemo } from "react";
import { useAppTheme } from "@theme";
import { IRecordSaveUiErrorCalloutErrorComponents, RecordSaveUiErrorCalloutErrorComponents } from "./components";
import { getRecordSaveUiErrorCalloutErrorStyles } from "./styles";

export interface IRecordSaveUiErrorCalloutErrorProps {
    /** The display name of the field it is about, if it is about one. */
    fieldName?: string;
    message: string;
    components?: Partial<IRecordSaveUiErrorCalloutErrorComponents>;
}

/** One reason a record refused to save. */
export const RecordSaveUiErrorCalloutError = (props: IRecordSaveUiErrorCalloutErrorProps) => {
    const theme = useAppTheme();
    const styles = useMemo(() => getRecordSaveUiErrorCalloutErrorStyles(theme), [theme]);
    const components = { ...RecordSaveUiErrorCalloutErrorComponents, ...props.components };
    return components.onRender({
        className: styles.error,
        children: <>
            {props.fieldName && components.onRenderFieldName({ className: styles.fieldName, text: props.fieldName })}
            {components.onRenderMessage({ className: styles.message, text: props.message })}
        </>,
    });
};
