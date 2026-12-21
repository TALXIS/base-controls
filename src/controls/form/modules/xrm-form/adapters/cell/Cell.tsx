import { Cell as FormCell } from "../../../../adapters/cell";
import { IFormXmlCell } from "../../form-xml-form";
import { Control } from "../control";
import { useXrmCell } from "./useXrmCell";

export const Cell = ({ cell }: { cell: IFormXmlCell }) => {
    cell = useXrmCell(cell);

    return <FormCell
        id={cell.id ?? cell.control?.datafieldname ?? undefined}
        colspan={cell.colspan}
        rowspan={cell.rowspan}
        label={cell.getLabel() ?? undefined}>
        {cell.control && <Control control={cell.control} />}
    </FormCell>

}