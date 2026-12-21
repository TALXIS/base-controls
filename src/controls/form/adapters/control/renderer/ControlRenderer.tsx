import { NestedControlRenderer } from "@fields/nested-control-renderer";
import type { IControlRenderProps } from "../components";
import { useForm } from "../../../hooks";
import { BaseControls, usePcfContext } from "@pcf";
import { IColumn, Sanitizer } from "@talxis/client-libraries";

const getControlValue = (column: IColumn, value: any): any => {
    switch (column.dataType) {
        case "TwoOptions": {
            if (typeof value === "string") {
                return value === "1";
            }
            return value;
        }
        case "OptionSet": {
            return value ? parseInt(value, 10) : null;
        }
        case "MultiSelectPicklist": {
            return value ? value.split(",").map((item: string) => parseInt(item, 10)) : null;
        }
        case "Lookup.Simple":
        case "Lookup.Customer":
        case "Lookup.Owner":
        case "Lookup.Regarding": {
            const lookupValue = value && !Array.isArray(value) ? [value] : value;
            return lookupValue?.map((item: ComponentFramework.EntityReference) => Sanitizer.Lookup.getLookupValue(item));
        }
        default: {
            return value;
        }
    }
}

/** The field's control, chosen by its data type. */
export const ControlRenderer = (props: IControlRenderProps) => {
    const { disabled, field } = props;
    const form = useForm();
    const column = field.getColumn();
    const context = usePcfContext();
    const validationResult = form.saveOperationPerformed ? form.getFieldValidation(column.name) : null;

    const onNotifyOutputChanged = (outputs: any) => {
        field.setValue(outputs.value);
    }

    return <NestedControlRenderer
        context={context}
        parameters={{
            ControlName: BaseControls.GetControlNameForDataType(column.dataType),
            ControlStates: {
                isControlDisabled: disabled
            },
            Bindings: {
                value: {
                    type: column.dataType,
                    value: getControlValue(column, field.getValue()),
                    formattedValue: field.getFormattedValue(),
                    isStatic: false,
                    metadata: {
                        onOverrideMetadata: (metadata) => {
                            return column.metadata;
                        }
                    },
                    error: validationResult?.error,
                    errorMessage: validationResult?.errorMessage
                }
            }
        }}
        onNotifyOutputChanged={onNotifyOutputChanged}
    />
}