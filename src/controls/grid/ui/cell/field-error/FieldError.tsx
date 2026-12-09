import { useTheme } from "@theme";
import { useMemo } from "react";

import { getClassNames, IAlignment } from "@core";
import { FieldErrorComponents, IFieldErrorComponents } from "./components";
import { FIELD_ERROR_OUTLINE_CLASS, getFieldErrorStyles } from "./styles";
import { ErrorIcon } from "./icon";

export interface IFieldErrorProps {
    /** What is wrong with the value, in the record's words. */
    message?: string;
    /** Which edge the cell's value reads from. */
    alignment?: IAlignment;
    components?: Partial<IFieldErrorComponents>;
}

const FieldErrorRoot = (props: IFieldErrorProps) => {
    const { message, alignment = 'left' } = props;
    const theme = useTheme();
    const styles = useMemo(() => getFieldErrorStyles(theme, alignment), [theme, alignment]);
    const components = { ...FieldErrorComponents, ...props.components };

    if (!message) {
        return null;
    }
    return <>
        {components.onRenderOutline({ className: getClassNames([FIELD_ERROR_OUTLINE_CLASS, styles.outline]), 'aria-hidden': true })}
        {components.onRenderIcon({ className: styles.fieldErrorRoot, message })}
    </>;
};

/** What a cell says about a value its record refuses. */
export const FieldError = Object.assign(FieldErrorRoot, {
    Icon: ErrorIcon,
});
