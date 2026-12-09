import { IField } from "@talxis/client-libraries";
import { getControlStyles } from "./styles";
import { useEffect, useMemo } from "react";
import { useForm } from "../root/context";
import { useField } from "../field";
import { useDisabledContext } from "../../ui/cell";
import { ControlComponents, IControlComponents } from "./components";
import { ControlComponentContext, useControlComponents } from "./context";
import { ControlRenderer } from "./renderer";

/** Props for `Form.Control`. */
export interface IControlProps {
    id?: string;
    disabled?: boolean;
    components?: Partial<IControlComponents>;
}

const BoundControl = (props: IControlProps & { field: IField }) => {
    const { field } = props;
    const form = useForm();
    const components = useControlComponents();
    const validationResult = form.saveOperationPerformed ? form.getFieldValidation(field.getColumn().name) : null;
    const styles = useMemo(() => getControlStyles(), []);


    return <>{components.onRender({
        className: styles.control,
        children: <>
            {components.onRenderControl({ field, id: props.id, disabled: props.disabled ?? false })}
            {validationResult?.error && components.onRenderError({ message: validationResult.errorMessage ?? '' })}
        </>,
    })}</>
}

const ControlRoot = (props: IControlProps) => {
    const { disabled = false } = props;
    const field = useField();
    const disabledContext = useDisabledContext();
    const components = {...ControlComponents, ...props.components};

    useEffect(() => {
        disabledContext?.onDisabledChange(disabled);
    }, [disabled, disabledContext?.onDisabledChange]);

    if (!field) {
        return <>{components.onRenderError({ message: 'Unbound controls are currently not supported.' })}</>
    }
    return <ControlComponentContext.Provider value={components}>
        <BoundControl {...props} field={field} />
    </ControlComponentContext.Provider>
}

/** The control of the field around it, with its validation error. */
export const Control = Object.assign(ControlRoot, {
    /** The field's control, chosen by its data type. */
    Renderer: ControlRenderer,
});
