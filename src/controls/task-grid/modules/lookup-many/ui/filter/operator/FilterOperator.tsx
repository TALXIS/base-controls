import { IOptionSet, OptionSet } from "@fields/option-set";
import type { IFilterOperatorRenderProps } from "../components";

/** The operators as an option set field. */
export const FilterOperator = (props: IFilterOperatorRenderProps) => <OptionSet
    context={props.context}
    parameters={{ value: { raw: props.operator, attributes: { Options: props.operators.map(operator => ({ Value: operator.value, Label: operator.label, Color: '' })) } } as IOptionSet['parameters']['value'] }}
    onNotifyOutputChanged={outputs => outputs.value != null && props.onChange(outputs.value)} />;
