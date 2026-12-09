import { IGridModule } from "../../interfaces";
import { IGridSortingComponents } from "./components";
import { Sorting } from "./Sorting";

export interface ISortingModuleParameters {
    /** Overrides for the parts of what this module draws, by piece. */
    components?: IGridSortingComponents;
}

export interface ISortingModule extends IGridModule<'sorting'> { }

/** Builds the module that lets the grid be sorted. */
export const createSortingModule = (parameters?: ISortingModuleParameters): ISortingModule => ({
    name: 'sorting',
    onLoad: grid => new Sorting({ grid, components: parameters?.components ?? {} }),
});
