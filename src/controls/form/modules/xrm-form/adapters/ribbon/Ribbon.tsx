import { Ribbon as FormRibbon } from "../../../../adapters/ribbon";
import { useXrmFormContext } from "../root/context";
import { useXrmFormComponents } from "../root/context";


//TODO: this on save is wrong, we should have basic ribbon commandbar => taking buttons and rendering them correctly, handling the loadings and etc,
//then have the form ribbon that adds the various events and etc, then we can use that ribbon here and override the ribbon button
export const Ribbon = () => {
    const formContext = useXrmFormContext();
    const components = useXrmFormComponents();

    //a failed save has already reached onError
    const save = async () => {
        try {
            await formContext.data.save();
        }
        catch { }
    };

    return <FormRibbon onSave={save} components={components.ribbon} />
}