import { useMemo } from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { useTheme } from "@theme";
import type { IEditColumnsListColumn } from "../components";
import { ListColumnComponents, IListColumnComponents } from "./components";
import { getListColumnStyles } from "./styles";
import { ColumnBox } from "./box";
import { ColumnText } from "./text";
import { ColumnCommands } from "./commands";

export interface IListColumnProps extends IEditColumnsListColumn {
    components?: Partial<IListColumnComponents>;
}

const ListColumnRoot = (props: IListColumnProps) => {
    const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id: props.column.name });
    const theme = useTheme();
    const styles = useMemo(() => getListColumnStyles(theme), [theme]);
    const components = { ...ListColumnComponents, ...props.components };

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

/** One column in the list, dragged by its body. */
export const ListColumn = Object.assign(ListColumnRoot, {
    /** The dragged element. */
    Box: ColumnBox,
    /** The column's name. */
    Text: ColumnText,
    /** The column's commands. */
    Commands: ColumnCommands,
});
