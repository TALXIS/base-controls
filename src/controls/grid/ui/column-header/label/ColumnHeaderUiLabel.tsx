import { useMemo } from "react";
import { ColumnHeaderUiLabelComponents, IColumnHeaderUiLabelComponents } from "./components";
import { getColumnHeaderUiLabelStyles } from "./styles";

export interface IColumnHeaderUiLabelProps {
    /** What the column is called. */
    name?: string;
    components?: Partial<IColumnHeaderUiLabelComponents>;
}

/** What a column is called. */
export const ColumnHeaderUiLabel = (props: IColumnHeaderUiLabelProps) => {
    const components = { ...ColumnHeaderUiLabelComponents, ...props.components };
    const styles = useMemo(() => getColumnHeaderUiLabelStyles(), []);

    return components.onRender({ className: styles.label, text: props.name });
};
