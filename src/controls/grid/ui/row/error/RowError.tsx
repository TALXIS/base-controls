import { useMemo } from "react";
import { IRowUiErrorComponents, RowUiErrorComponents } from "./components";
import { getRowUiErrorStyles } from "./styles";

export interface IRowUiErrorProps {
    /** What went wrong. */
    message: string;
    components?: Partial<IRowUiErrorComponents>;
}

/** An error the width of the row. */
export const RowUiError = (props: IRowUiErrorProps) => {
    const components = { ...RowUiErrorComponents, ...props.components };
    const styles = useMemo(() => getRowUiErrorStyles(), []);

    return components.onRender({ className: styles.messageBarRoot, message: props.message });
};
