import { useRerender, useEventEmitter } from "@core";
import { IFormXmlTab } from "../../form-xml-form";

export const useXrmTab = (tab: IFormXmlTab) => {
    const { rerender } = useRerender();
    useEventEmitter(tab.events, ['onSectionVisibilityChanged', 'onLabelChanged'], rerender);

    return tab;
}