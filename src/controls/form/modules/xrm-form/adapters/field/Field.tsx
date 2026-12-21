import { Field as FormField } from "../../../../adapters/field";
import { IFormXmlControl } from "../../form-xml-form";
import { useXrmAttribute } from "./useXrmAttribute";

export interface IFieldProps {
    children?: React.ReactNode;
    control?: IFormXmlControl;
    //has to be like this so children rerenders when field event emitter toggles
    onRenderChildren?: () => React.ReactNode;
}

export const Field = (props: IFieldProps) => {
    const { onRenderChildren } = props;
    const datafieldname = props.control?.datafieldname;
    const attribute = useXrmAttribute(props.control?.datafieldname);
    const validation = attribute?.getValidation();
    const requiredLevel = attribute?.getRequiredLevel();

    return <FormField name={datafieldname} validation={validation} requiredLevel={requiredLevel}>
        {onRenderChildren?.()}
    </FormField>
}