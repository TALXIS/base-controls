import { useTheme } from "@theme";
import { Fragment, useMemo } from "react";
import { ITemplatesUiRecordListComponents, TemplatesUiRecordListComponents } from "./components";
import { getTemplatesUiRecordListStyles } from "./styles";
import { RECORD_LIST_HEIGHT, RECORD_LIST_ITEM_HEIGHT, RECORD_SELECTOR_WIDTH } from "../constants";

export interface IRecordListItem {
    id: string;
    name?: string;
}

export interface ITemplatesUiRecordListProps {
    records: IRecordListItem[];
    onRecordSelected: (recordId: string) => void;
    components?: Partial<ITemplatesUiRecordListComponents>;
}

/** A virtualized list of records, each a button that picks it. */
export const TemplatesUiRecordList = (props: ITemplatesUiRecordListProps) => {
    const { records } = props;
    const components = { ...TemplatesUiRecordListComponents, ...props.components };
    const theme = useTheme();
    const styles = useMemo(() => getTemplatesUiRecordListStyles(theme), [theme]);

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
