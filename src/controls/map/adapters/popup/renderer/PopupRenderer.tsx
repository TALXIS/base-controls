import { Card } from "@ui";
import { useMap, useMapRecord } from "../../root/context";
import { IPopupRendererComponents } from "../components";
import { PopupHeader } from "../header";
import { FieldList } from "../field-list";
import { PopupField } from "../field";

/** Props for `Map.Popup.Renderer`. */
export interface IPopupRendererProps {
    components?: IPopupRendererComponents;
}

/** The default popup: the record's name, and its visible columns that hold a value. */
export const PopupRenderer = (props: IPopupRendererProps) => {
    const components = props.components ?? {};
    const record = useMapRecord();
    const provider = useMap().services.get('provider');
    const columns = provider.getColumns().filter(column => !column.isHidden && !column.isPrimary && !!record.getFormattedValue(column.name));

    return <>
        <PopupHeader components={components.header} />
        {columns.length > 0 && <Card.Body components={components.body}>
            <FieldList components={components.fieldList}>
                {columns.map(column => <PopupField key={column.name} columnName={column.name} components={components.field} />)}
            </FieldList>
        </Card.Body>}
    </>;
};
