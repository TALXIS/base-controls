import { Card, ICardHeaderPartsComponents, IFieldOptionSetComponents, Field } from "@ui";
import { useMap, useMapRecord } from "../../root/context";

/** The replaceable pieces of the popup's header, by the part they belong to. */
export interface IPopupHeaderComponents extends ICardHeaderPartsComponents {
    status?: Partial<IFieldOptionSetComponents>;
}

/** Props for `Map.Popup.Header`. */
export interface IPopupHeaderProps {
    /** An option set column shown beside the name as a tag in its option's colour. */
    statusColumnName?: string;
    components?: IPopupHeaderComponents;
}

/** The record's name, with its status beside it. */
export const PopupHeader = (props: IPopupHeaderProps) => {
    const record = useMapRecord();
    const provider = useMap().services.get('provider');
    const getStatus = () => {
        const text = props.statusColumnName && record.getFormattedValue(props.statusColumnName);
        if (!props.statusColumnName || !text) {
            return undefined;
        }
        const value = record.getValue(props.statusColumnName);
        const options = provider.getColumnsMap()[props.statusColumnName]?.metadata?.OptionSet ?? [];
        return { text, color: options.find(option => String(option.Value) === String(value))?.Color };
    };
    const status = getStatus();
    const components = props.components ?? {};
    return <Card.Header components={components.header}>
        <Card.Header.Start components={components.headerStart}>
            <Card.Title components={components.title}>{record.getNamedReference().name ?? record.getRecordId()}</Card.Title>
        </Card.Header.Start>
        {status && <Card.Header.End components={components.headerEnd}>
            <Field.OptionSet label={status.text} color={status.color} components={components.status} />
        </Card.Header.End>}
    </Card.Header>;
};
