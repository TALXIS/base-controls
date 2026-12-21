import React from 'react';
import type { IColumn } from '@talxis/client-libraries';
import { useDatasetControl } from '@controls/dataset-control';
import {
    Grid, createAggregationModule, createCellRangeSelectionModule, createClipboardModule, createEditingModule, createFilteringModule, createGroupingModule,
    createLicenseModule, createRowSelectionModule, createSortingModule, IGrid, IGridCellRangeSelectionOptions, IGridClipboardOptions, IGridColDef,
    IGridColumnContext, IGridColumnModeControl, IGridModule, IAggregationModuleParameters, IGroupingModuleParameters,
} from '@controls/grid';
import { withoutUnset } from './PcfDatasetInputs';

/** The grid's setup in a view's `control.parameters`, the same in both dataset PCFs. */
export interface IPcfDatasetGridParameters {
    /** AG Grid Enterprise license key. */
    licenseKey?: string;
    rowHeight?: number;
    enableEditing?: boolean;
    /** Saves each edited record as soon as its value changes; on when unset. */
    enableAutoSave?: boolean;
    enableSorting?: boolean;
    enableFiltering?: boolean;
    /** Turns selecting cells by dragging across them on; `{}` selects with the defaults. */
    cellRangeSelection?: IGridCellRangeSelectionOptions;
    /** Turns copying and pasting cells on; `{}` copies with the defaults. */
    clipboard?: Pick<IGridClipboardOptions, 'clipboardDelimiter' | 'copyHeadersToClipboard' | 'copyGroupHeadersToClipboard' | 'suppressCutToClipboard' | 'suppressClipboardPaste' | 'suppressClipboardApi' | 'suppressLastEmptyLineOnPaste'>;
    /** Turns grouping on; left out, only columns the view groups are drawn grouped. */
    grouping?: Omit<IGroupingModuleParameters, 'components'>;
    /** Turns totals on; left out, only columns the view totals are drawn totalled. */
    aggregation?: Omit<IAggregationModuleParameters, 'components'>;
    enableZebra?: boolean;
    enableNavigation?: boolean;
    enableOptionSetColors?: boolean;
    selectableRows?: 'none' | 'single' | 'multiple';
    /** Changes the grid's column with the same `colId`. */
    colDefs?: IGridColDef[];
}

export interface IPcfDatasetGridProps {
    /** Read when the view mounts; defaults to `createPcfDatasetGridModules`. */
    modules?: IGridModule[];
}

const DEFAULT_GRID_PARAMETERS: IPcfDatasetGridParameters = {
    rowHeight: 42,
    enableEditing: false,
    enableAutoSave: true,
    enableSorting: true,
    enableFiltering: true,
    enableZebra: true,
    enableNavigation: true,
    enableOptionSetColors: false,
    selectableRows: 'multiple',
    cellRangeSelection: undefined,
    clipboard: undefined,
    grouping: undefined,
    aggregation: undefined,
};

const DEFAULT_GROUPING_PARAMETERS: IPcfDatasetGridParameters['grouping'] = {
    enableUserGrouping: true,
    pinGroupedColumns: true,
    defaultExpandedLevel: -1,
    maxSelectionGroupLoads: 50,
};

const DEFAULT_AGGREGATION_PARAMETERS: IPcfDatasetGridParameters['aggregation'] = {
    enableUserAggregation: true,
};

const resolveParameters = ({ grouping, aggregation, ...parameters }: IPcfDatasetGridParameters): IPcfDatasetGridParameters => ({
    ...DEFAULT_GRID_PARAMETERS,
    ...withoutUnset(parameters),
    ...(grouping && { grouping: { ...DEFAULT_GROUPING_PARAMETERS, ...withoutUnset(grouping) } }),
    ...(aggregation && { aggregation: { ...DEFAULT_AGGREGATION_PARAMETERS, ...withoutUnset(aggregation) } }),
});

/** The grid of both dataset PCFs, set up by the open view's `control.parameters`. */
export const PcfDatasetGrid = (props: IPcfDatasetGridProps) => {
    const datasetControl = useDatasetControl();
    const view = datasetControl.getView();
    const viewParameters = (view?.control?.parameters ?? {}) as IPcfDatasetGridParameters;
    const parameters = resolveParameters(viewParameters);
    return <Grid.ServerSide
        key={view?.id}
        stateKey="grid"
        modules={props.modules ?? createPcfDatasetGridModules(viewParameters, datasetControl.provider.getColumns())}
        rowHeight={parameters.rowHeight}
        enableZebra={parameters.enableZebra}
        enableNavigation={parameters.enableNavigation}
        enableOptionSetColors={parameters.enableOptionSetColors}
        onSetup={grid => applyColDefs(grid, parameters.colDefs ?? [])} />;
};

//at the consumer's default, so the view has the final word over every module
const applyColDefs = (grid: IGrid, colDefs: IGridColDef[]): void => {
    grid.columns.hooks.definitions.add(columnDefs => {
        for (const colDef of colDefs) {
            const existing = columnDefs.find(columnDef => columnDef.colId === colDef.colId);
            if (existing) {
                Object.assign(existing, colDef, { context: mergeContext(existing.context, colDef.context) });
            }
        }
    });
};

//a view changes one control parameter and keeps the column's others
const mergeContext = (context: IGridColumnContext = {}, changes: IGridColumnContext = {}): IGridColumnContext => ({
    ...context,
    ...changes,
    control: changes.control ? {
        parameters: { ...context.control?.parameters, ...changes.control.parameters },
        renderer: mergeModeControl(context.control?.renderer, changes.control.renderer),
        editor: mergeModeControl(context.control?.editor, changes.control.editor),
    } : context.control,
});

const mergeModeControl = (control?: IGridColumnModeControl, changes?: IGridColumnModeControl): IGridColumnModeControl | undefined => changes ? {
    ...control,
    ...changes,
    parameters: { ...control?.parameters, ...changes.parameters },
} : control;

/**
 * The modules a view's `control.parameters` turn on.
 * @param columns The provider's; a grouped or totalled one adds its module by itself.
 */
export const createPcfDatasetGridModules = (viewParameters: IPcfDatasetGridParameters, columns: IColumn[]): IGridModule[] => {
    const parameters = resolveParameters(viewParameters);
    const modules: IGridModule[] = [];
    if (parameters.licenseKey) {
        modules.push(createLicenseModule({ key: parameters.licenseKey }));
    }
    if (parameters.cellRangeSelection) {
        modules.push(createCellRangeSelectionModule(parameters.cellRangeSelection));
    }
    if (parameters.clipboard) {
        modules.push(createClipboardModule(parameters.clipboard));
    }
    if (parameters.selectableRows && parameters.selectableRows !== 'none') {
        modules.push(createRowSelectionModule({ mode: parameters.selectableRows }));
    }
    if (parameters.enableEditing) {
        modules.push(createEditingModule({ enableAutoSave: parameters.enableAutoSave }));
    }
    if (parameters.enableSorting) {
        modules.push(createSortingModule());
    }
    if (parameters.enableFiltering) {
        modules.push(createFilteringModule());
    }
    if (parameters.grouping || columns.some(column => column.grouping?.isGrouped)) {
        modules.push(createGroupingModule(parameters.grouping ?? { ...DEFAULT_GROUPING_PARAMETERS, enableUserGrouping: false }));
    }
    if (parameters.aggregation || columns.some(column => column.aggregation?.aggregationFunction)) {
        modules.push(createAggregationModule(parameters.aggregation ?? { ...DEFAULT_AGGREGATION_PARAMETERS, enableUserAggregation: false }));
    }
    return modules;
};
