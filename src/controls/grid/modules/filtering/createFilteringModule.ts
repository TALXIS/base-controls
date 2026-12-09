import { IGridModule } from "../../interfaces";
import { Filtering } from "./Filtering";
import { IGridFilteringComponents } from "./components";

export interface IFilteringModuleParameters {
    /** Overrides for the parts of what this module draws, by piece. */
    components?: IGridFilteringComponents;
}

export interface IFilteringModule extends IGridModule<'filtering'> { }

/** Builds the module that lets the grid be filtered. */
export const createFilteringModule = (parameters?: IFilteringModuleParameters): IFilteringModule => ({
    name: 'filtering',
    onLoad: grid => new Filtering({ grid, components: parameters?.components ?? {} }),
});
