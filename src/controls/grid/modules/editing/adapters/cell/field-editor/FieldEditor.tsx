import { CellEditor, ICellEditorProps } from "../editor/CellEditor";
import { CellField } from "../../../../../adapters/cell/field/CellField";

export interface IFieldEditorProps extends ICellEditorProps { }

/** The cell of a record's column while it is being edited. */
export const FieldEditor = (props: IFieldEditorProps) => {
    return <CellField record={props.data} name={props.colDef!.colId!}>
        <CellEditor {...props} />
    </CellField>;
};
