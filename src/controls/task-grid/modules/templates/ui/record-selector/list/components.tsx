import { ListWindow } from "./window";
import { ListRecord } from "./record";

/** What the list is handed. */
export interface ISelectorListRenderProps {
    className: string;
    recordCount: number;
    recordHeight: number;
    height: number;
    width: number;
    /** Draws the record at `index`, placed by `style` in the virtualized list. */
    renderRecord: (index: number, style: React.CSSProperties) => React.ReactNode;
}

/** What one record is handed. */
export interface IListRecordRenderProps {
    className: string;
    /** Where the virtualized list places it. */
    style: React.CSSProperties;
    text?: string;
    iconName?: string;
    onSelect: () => void;
}

/** The replaceable pieces of {@link RecordList}. */
export interface ISelectorListComponents {
    /** Defaults to `TaskGrid.Templates.Ui.RecordSelector.List.Window`. */
    onRender: (props: ISelectorListRenderProps) => JSX.Element | null;
    /** What picks one record; defaults to `TaskGrid.Templates.Ui.RecordSelector.List.Record`. */
    onRenderRecord: (props: IListRecordRenderProps) => JSX.Element | null;
}

/** The defaults for {@link ISelectorListComponents}. */
export const SelectorListComponents: ISelectorListComponents = {
    onRender: props => <ListWindow {...props} />,
    onRenderRecord: props => <ListRecord {...props} />,
};
