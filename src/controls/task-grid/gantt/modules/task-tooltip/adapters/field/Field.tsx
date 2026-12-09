import { getSelectedOptions } from "@data";
import { IFieldValueComponents, Field as SharedField } from "@ui";
import { useTaskTooltip } from "../surface/context";

export interface IFieldProps {
    columnName: string;
    iconName?: string;
    components?: Partial<IFieldValueComponents>;
}

/** One column of the task under its display name, an option set's as tags; nothing while empty. */
export const Field = (props: IFieldProps) => {
    const { gantt, record } = useTaskTooltip();
    const value = record.getFormattedValue(props.columnName);
    if (!value) {
        return null;
    }
    const column = gantt.getTaskRuntime().getProvider().getColumnsMap()[props.columnName];
    const label = column?.displayName ?? props.columnName;
    const options = column ? getSelectedOptions(record.getValue(props.columnName), column) : [];
    return <SharedField.Value label={label} iconName={props.iconName} components={props.components}>
        {options.length > 0 ? options.map(option => <SharedField.OptionSet key={option.value} label={option.label} color={option.color} />) : value}
    </SharedField.Value>;
};
