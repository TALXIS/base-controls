import { RowSelectionModule } from "ag-grid-community";
import { ServiceRegistry } from "@core";
import { IGridModule } from "../../interfaces";
import { RowSelection } from "./RowSelection";
import { IGridRowSelectionServiceMap } from "./interfaces";

export interface IRowSelectionModuleParameters {
    /** How many rows may be selected at once. */
    mode: 'single' | 'multiple';
}

export interface IRowSelectionModule extends IGridModule<'rowSelection'> { }

/** Builds the module that lets rows be selected. */
export const createRowSelectionModule = (parameters: IRowSelectionModuleParameters): IRowSelectionModule => ({
    name: 'rowSelection',
    agGridModules: [RowSelectionModule],
    onLoad: ({ services: gridServices }) => {
        const services = new ServiceRegistry<IGridRowSelectionServiceMap>();
        services.provide('gridServices', gridServices);
        return new RowSelection({ services, mode: parameters.mode });
    },
});
