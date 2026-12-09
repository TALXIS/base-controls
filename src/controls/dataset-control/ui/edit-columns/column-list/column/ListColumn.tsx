import { useMemo } from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { useTheme } from "@theme";
import type { IEditColumnsListColumn } from "../components";
import { DatasetControlUiEditColumnsColumnComponents, IDatasetControlUiEditColumnsColumnComponents } from "./components";
import { getDatasetControlUiEditColumnsColumnStyles } from "./styles";

export interface IDatasetControlUiEditColumnsColumnProps extends IEditColumnsListColumn {
    components?: Partial<IDatasetControlUiEditColumnsColumnComponents>;
}

/** One column in the list, dragged by its body. */
export const DatasetControlUiEditColumnsColumn = (props: IDatasetControlUiEditColumnsColumnProps) => {
    const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id: props.column.name });
    const theme = useTheme();
    const styles = useMemo(() => getDatasetControlUiEditColumnsColumnStyles(theme), [theme]);
    const components = { ...DatasetControlUiEditColumnsColumnComponents, ...props.components };

    return components.onRender({
        className: styles.column,
        columnName: props.column.name,
        rootRef: setNodeRef,
        style: { transform: CSS.Transform.toString(transform), transition },
        dragProps: { ...attributes, ...listeners },
        children: <>
            {components.onRenderText({ className: styles.text, text: props.text })}
            {components.onRenderCommands({ className: styles.commands, commands: props.commands })}
        </>,
    });
};
