import { useRerender, useEventEmitter } from "@core";
import { IFormXmlCell } from "../../form-xml-form";

export const useXrmCell = (cell: IFormXmlCell) => {
    const { rerender } = useRerender();
    useEventEmitter(cell.events, ['onLabelChanged'], rerender);

    return cell;
}