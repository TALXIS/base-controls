import { useMemo } from "react";
import { IRowErrorComponents, RowErrorComponents } from "./components";
import { getRowErrorStyles } from "./styles";
import { MessageBar } from "./message-bar";

export interface IRowErrorProps {
    /** What went wrong. */
    message: string;
    components?: Partial<IRowErrorComponents>;
}

const RowErrorRoot = (props: IRowErrorProps) => {
    const components = { ...RowErrorComponents, ...props.components };
    const styles = useMemo(() => getRowErrorStyles(), []);

    return components.onRender({ className: styles.messageBarRoot, message: props.message });
};

/** An error the width of the row. */
export const RowError = Object.assign(RowErrorRoot, {
    MessageBar,
});
