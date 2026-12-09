import { useEffect, useMemo, useRef } from "react";
import { DndContext, PointerSensor, useSensor } from "@dnd-kit/core";
import { restrictToVerticalAxis } from "@dnd-kit/modifiers";
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { DatasetControlUiEditColumnsColumn } from "./column";
import { DatasetControlUiEditColumnsColumnListComponents, IDatasetControlUiEditColumnsColumnListComponents, IEditColumnsListColumn } from "./components";
import { getDatasetControlUiEditColumnsColumnListStyles } from "./styles";

/** Props for the list of chosen columns, as plain UI. */
export interface IDatasetControlUiEditColumnsColumnListProps {
    /** The chosen columns, in order. */
    columns: IEditColumnsListColumn[];
    /** The column scrolled into view, e.g. the one just added. */
    scrollToName?: string;
    /** Puts the column where `targetName` is. */
    onMove: (name: string, targetName: string) => void;
    /** Replacements for its slots. */
    components?: Partial<IDatasetControlUiEditColumnsColumnListComponents>;
}

/** The chosen columns, dragged to reorder. */
export const DatasetControlUiEditColumnsColumnList = (props: IDatasetControlUiEditColumnsColumnListProps) => {
    const components = { ...DatasetControlUiEditColumnsColumnListComponents, ...props.components };
    const styles = useMemo(() => getDatasetControlUiEditColumnsColumnListStyles(), []);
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
                children: props.columns.map(item => <DatasetControlUiEditColumnsColumn key={item.column.name} {...item} components={components.column} />),
            })}
        </SortableContext>
    </DndContext>;
};

