import { RowSelectionModule } from "ag-grid-community";
import { IGridModule } from "../../interfaces";
import { RowSelection } from "./RowSelection";

export interface IRowSelectionModuleParameters {
    /** How many rows may be selected at once. */
    mode: 'single' | 'multiple';
}

export interface IRowSelectionModule extends IGridModule<'rowSelection'> { }

/** Builds the module that lets rows be selected. */
export const createRowSelectionModule = (parameters: IRowSelectionModuleParameters): IRowSelectionModule => ({
    name: 'rowSelection',
    agGridModules: [RowSelectionModule],
    onLoad: grid => new RowSelection({ grid, mode: parameters.mode }),
});
