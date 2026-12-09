import { Control as FormControl } from "../../../../adapters/control";
import { IFormXmlControl } from "../../form-xml-form";
import { useXrmControl } from "./useXrmControl";
import { useXrmFormComponents } from "../root/context";

export const Control = (props: {control: IFormXmlControl}) => {
    const control = useXrmControl(props.control);
    const components = useXrmFormComponents();

    return <FormControl 
        id={control.id}
        disabled={control.getDisabled()} 
        components={components?.control} />
}