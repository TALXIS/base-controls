import { CellRenderer, ICellRendererProps } from "../renderer/CellRenderer";
import { CellField } from "../field/CellField";

export interface IFieldRendererProps extends ICellRendererProps { }

/** The cell of a record's column: bound to the field, and drawing what that field holds. */
export const FieldRenderer = (props: IFieldRendererProps) => {
    return <CellField record={props.data} name={props.colDef!.colId!}>
        <CellRenderer {...props} />
    </CellField>;
};
