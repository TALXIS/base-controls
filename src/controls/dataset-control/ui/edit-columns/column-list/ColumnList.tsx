import { useEffect, useMemo, useRef } from "react";
import { DndContext, PointerSensor, useSensor } from "@dnd-kit/core";
import { restrictToVerticalAxis } from "@dnd-kit/modifiers";
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { ListColumn } from "./column";
import { ColumnListComponents, IColumnListComponents, IEditColumnsListColumn } from "./components";
import { getColumnListStyles } from "./styles";

/** Props for the list of chosen columns, as plain UI. */
export interface IColumnListProps {
    /** The chosen columns, in order. */
    columns: IEditColumnsListColumn[];
    /** The column scrolled into view, e.g. the one just added. */
    scrollToName?: string;
    /** Puts the column where `targetName` is. */
    onMove: (name: string, targetName: string) => void;
    /** Replacements for its slots. */
    components?: Partial<IColumnListComponents>;
}

const ColumnListRoot = (props: IColumnListProps) => {
    const components = { ...ColumnListComponents, ...props.components };
    const styles = useMemo(() => getColumnListStyles(), []);
    const sensor = useSensor(PointerSensor);
    const rootRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (props.scrollToName) {
            rootRef.current?.querySelector(`[data-column-name="${CSS.escape(props.scrollToName)}"]`)?.scrollIntoView({ block: 'nearest' });
        }
    }, [props.scrollToName]);

    return <DndContext sensors={[sensor]} modifiers={[restrictToVerticalAxis]} onDragEnd={event => props.onMove(`${event.active.id}`, `${event.over?.id ?? ''}`)}>
        <SortableContext strategy={verticalListSortingStrategy} items={props.columns.map(item => item.column.name)}>
            {components.onRender({
                className: styles.editColumnsColumnList,
                rootRef,
                children: props.columns.map(item => <ListColumn key={item.column.name} {...item} components={components.column} />),
            })}
        </SortableContext>
    </DndContext>;
};

/** The chosen columns, dragged to reorder. */
export const ColumnList = Object.assign(ColumnListRoot, {
    /** One chosen column, with the pieces its slots draw. */
    Column: ListColumn,
});
