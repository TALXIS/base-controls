import { useTheme } from "@theme";
import { Fragment, useMemo } from "react";
import { ISelectorListComponents, SelectorListComponents } from "./components";
import { getSelectorListStyles } from "./styles";
import { RECORD_LIST_HEIGHT, RECORD_LIST_ITEM_HEIGHT, RECORD_SELECTOR_WIDTH } from "../constants";
import { ListWindow } from "./window";
import { ListRecord } from "./record";

export interface IRecordListItem {
    id: string;
    name?: string;
}

export interface ISelectorListProps {
    records: IRecordListItem[];
    onRecordSelected: (recordId: string) => void;
    components?: Partial<ISelectorListComponents>;
}

const SelectorListRoot = (props: ISelectorListProps) => {
    const { records } = props;
    const components = { ...SelectorListComponents, ...props.components };
    const theme = useTheme();
    const styles = useMemo(() => getSelectorListStyles(theme), [theme]);

    return components.onRender({
        className: styles.root,
        recordCount: records.length,
        recordHeight: RECORD_LIST_ITEM_HEIGHT,
        height: RECORD_LIST_HEIGHT,
        width: RECORD_SELECTOR_WIDTH,
        renderRecord: (index, style) => {
            const record = records[index];
            return <Fragment key={record.id}>{components.onRenderRecord({ className: styles.record, style, text: record.name, onSelect: () => props.onRecordSelected(record.id) })}</Fragment>;
        },
    });
};

/** A virtualized list of records, each a button that picks it. */
export const SelectorList = Object.assign(SelectorListRoot, {
    /** A react-window list drawing only the records in view. */
    Window: ListWindow,
    /** A command bar button that picks the record. */
    Record: ListRecord,
});
