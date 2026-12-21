import { IRecord } from "@talxis/client-libraries";
import { ICellEditorComp } from "ag-grid-community";

/** Stands in for an editor where the cell's own control takes the input. */
export class InCellEditor implements ICellEditorComp<IRecord> {
    private _element = document.createElement('span');

    public getGui(): HTMLElement {
        return this._element;
    }

    public getValue(): undefined {
        return undefined;
    }

    public isCancelBeforeStart(): boolean {
        return true;
    }
}
