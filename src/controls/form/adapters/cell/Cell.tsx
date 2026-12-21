import { FormUi } from "../../ui";
import type { ICellProps as IUiCellProps } from "../../ui/cell";
import { useField } from "../field";
import { FormRuntime } from "../../runtime/FormRuntime";
import { useForm } from "../root/context";

/** Props for `Form.Cell`. */
export interface ICellProps extends IUiCellProps { }

/** A field's cell, labelled with its column's display name unless given a `label`. */
export const Cell = (props: ICellProps) => {
    const field = useField();
    const form = useForm();
    const hasExplicitLabelProp = Object.prototype.hasOwnProperty.call(props, "label");
    
    const label = hasExplicitLabelProp ? props.label : field?.getColumn().displayName;
    const { requiredLevel = FormRuntime.getRequiredLevelEnumFromXrm(field ? form.getFieldRequiredLevel(field.getColumn().name) : undefined)} = props;

    return <FormUi.Cell {...props} requiredLevel={requiredLevel} label={label} />
}