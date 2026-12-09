import { CommandBarButton } from "@fluentui/react";
import { FixedSizeList } from "react-window";

/** What the list is handed. */
export interface ITemplatesUiRecordListRenderProps {
    className: string;
    recordCount: number;
    recordHeight: number;
    height: number;
    width: number;
    /** Draws the record at `index`, placed by `style` in the virtualized list. */
    renderRecord: (index: number, style: React.CSSProperties) => React.ReactNode;
}

/** What one record is handed. */
export interface ITemplatesUiRecordListRecordRenderProps {
    className: string;
    /** Where the virtualized list places it. */
    style: React.CSSProperties;
    text?: string;
    iconName?: string;
    onSelect: () => void;
}

/** The replaceable pieces of {@link RecordList}. */
export interface ITemplatesUiRecordListComponents {
    onRender: (props: ITemplatesUiRecordListRenderProps) => JSX.Element | null;
    /** What picks one record. */
    onRenderRecord: (props: ITemplatesUiRecordListRecordRenderProps) => JSX.Element | null;
}

/** The defaults for {@link ITemplatesUiRecordListComponents}. */
export const TemplatesUiRecordListComponents: ITemplatesUiRecordListComponents = {
    onRender: props => <FixedSizeList className={props.className} itemCount={props.recordCount} itemSize={props.recordHeight} height={props.height} width={props.width}>
        {({ index, style }) => <>{props.renderRecord(index, style)}</>}
    </FixedSizeList>,
    onRenderRecord: props => <CommandBarButton className={props.className} style={props.style} text={props.text} iconProps={props.iconName ? { iconName: props.iconName } : undefined} onClick={() => props.onSelect()} />,
};
