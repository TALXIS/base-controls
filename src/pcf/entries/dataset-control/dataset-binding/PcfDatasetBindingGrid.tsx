import React from 'react';
import { IDatasetControlViewControl, useDatasetControl } from '@controls/dataset-control';
import type { IGridColDef } from '@controls/grid';
import { createPcfDatasetControlGridModules, IPcfDatasetControlGridParameters, PcfDatasetControlGrid } from '../PcfDatasetControlGrid';
import type { IPcfDatasetBindingBodyProps } from './PcfDatasetBindingFrame';
import type { PcfDatasetBindingGetter, PcfDatasetBindingValue } from './PcfDatasetBinding';
import { createPowerAppsInlineRibbonModule, IPowerAppsInlineRibbonParameters } from './power-apps/PowerAppsInlineRibbon';

/** The grid's setup a view of the dataset binding carries in `control.parameters`. */
export interface IPcfDatasetBindingGridParameters extends IPcfDatasetControlGridParameters {
    /** Shows these host commands in the rows. */
    inlineRibbon?: Omit<IPowerAppsInlineRibbonParameters, 'getRecordCommands'>;
}

type Flag = ComponentFramework.PropertyTypes.EnumProperty<'true' | 'false'>;

/** The bindings of the grid PCF that set up its grid. */
export interface IPcfDatasetBindingGridInputs {
    RowHeight?: ComponentFramework.PropertyTypes.WholeNumberProperty;
    EnableEditing?: Flag;
    EnableAutoSave?: Flag;
    EnableSorting?: Flag;
    EnableFiltering?: Flag;
    EnableNavigation?: Flag;
    EnableOptionSetColors?: Flag;
    EnableZebra?: Flag;
    SelectableRows?: ComponentFramework.PropertyTypes.EnumProperty<'none' | 'single' | 'multiple'>;
    EnableGrouping?: Flag;
    GroupingType?: ComponentFramework.PropertyTypes.EnumProperty<'nested' | 'flat'>;
    EnableGroupedColumnsPinning?: Flag;
    DefaultExpandedGroupLevel?: ComponentFramework.PropertyTypes.WholeNumberProperty;
    EnableAggregation?: Flag;
    /** Comma-separated ids of the host's commands shown in the rows. */
    InlineRibbonButtonIds?: ComponentFramework.PropertyTypes.StringProperty;
    /** JSON AG Grid column definitions, laid by `colId` over how the grid draws its columns. */
    GridColumns?: ComponentFramework.PropertyTypes.StringProperty;
}

/** The names of the grid bindings. */
export type PcfDatasetBindingGridBinding = 'EnableEditing' | 'EnableAutoSave' | 'EnableSorting' | 'EnableFiltering' | 'EnableNavigation' | 'EnableOptionSetColors'
    | 'EnableZebra' | 'SelectableRows' | 'RowHeight' | 'EnableGrouping' | 'GroupingType' | 'EnableGroupedColumnsPinning' | 'DefaultExpandedGroupLevel'
    | 'EnableAggregation' | 'InlineRibbonButtonIds' | 'GridColumns';

/**
 * The grid's setup in a view's `control.parameters`, from the grid PCF's bindings.
 *
 * @param getBinding The value a binding has, as the host hands it: `'true'` and `'false'` or the value itself.
 */
export const getPcfDatasetBindingGridParameters = (getBinding: (name: PcfDatasetBindingGridBinding) => PcfDatasetBindingValue): IPcfDatasetBindingGridParameters => {
    const flag = (name: PcfDatasetBindingGridBinding) => toFlag(getBinding(name));
    const number = (name: PcfDatasetBindingGridBinding) => toNumber(getBinding(name));
    const commandButtonIds = String(getBinding('InlineRibbonButtonIds') ?? '').split(',').map(id => id.trim()).filter(Boolean);
    return withoutUnset({
        enableEditing: flag('EnableEditing'),
        enableAutoSave: flag('EnableAutoSave'),
        enableSorting: flag('EnableSorting'),
        enableFiltering: flag('EnableFiltering'),
        enableNavigation: flag('EnableNavigation'),
        enableOptionSetColors: flag('EnableOptionSetColors'),
        enableZebra: flag('EnableZebra'),
        selectableRows: toSelectableRows(getBinding('SelectableRows')),
        rowHeight: number('RowHeight'),
        grouping: flag('EnableGrouping') ? withoutUnset({
            type: toGroupingType(getBinding('GroupingType')),
            pinGroupedColumns: flag('EnableGroupedColumnsPinning'),
            defaultExpandedLevel: number('DefaultExpandedGroupLevel'),
        }) : undefined,
        aggregation: flag('EnableAggregation') ? {} : undefined,
        inlineRibbon: commandButtonIds.length > 0 ? { commandButtonIds } : undefined,
        colDefs: toColDefs(getBinding('GridColumns')),
    });
};

/** The grid's setup in a view's `control`, from the grid PCF's bindings. */
export const getPcfDatasetBindingGridControl = (getBinding: PcfDatasetBindingGetter): IDatasetControlViewControl => ({ name: 'grid', parameters: { ...getPcfDatasetBindingGridParameters(getBinding) } });

const isUnset = (value: PcfDatasetBindingValue): value is null | undefined | '' => value === null || value === undefined || value === '';

const toFlag = (value: PcfDatasetBindingValue): boolean | undefined => isUnset(value) ? undefined : value === true || value === 'true';

const toNumber = (value: PcfDatasetBindingValue): number | undefined => isUnset(value) || isNaN(Number(value)) ? undefined : Number(value);

const toSelectableRows = (value: PcfDatasetBindingValue): IPcfDatasetBindingGridParameters['selectableRows'] => {
    switch (value) {
        case 'true':
        case true:
            return 'multiple';
        case 'false':
        case false:
            return 'none';
        case 'none':
        case 'single':
        case 'multiple':
            return value;
    }
    return undefined;
};

const toColDefs = (value: PcfDatasetBindingValue): IGridColDef[] | undefined => {
    if (isUnset(value)) {
        return undefined;
    }
    const colDefs = JSON.parse(String(value));
    if (!Array.isArray(colDefs)) {
        throw new Error('The "GridColumns" binding must be a JSON array of column definitions.');
    }
    return colDefs;
};

const toGroupingType = (value: PcfDatasetBindingValue): 'nested' | 'flat' | undefined => value === 'nested' || value === 'flat' ? value : undefined;

//a module spreads these over its defaults
const withoutUnset = <T extends object>(value: T): T => Object.fromEntries(Object.entries(value).filter(([, entry]) => entry !== undefined)) as T;

/** The grid a data-set-bound PCF draws, set up by the open view's `control.parameters`. */
export const PcfDatasetBindingGrid = (props: IPcfDatasetBindingBodyProps) => {
    const parameters = (useDatasetControl().getView()?.control?.parameters ?? {}) as IPcfDatasetBindingGridParameters;
    const modules = createPcfDatasetControlGridModules(parameters);
    if (parameters.inlineRibbon) {
        modules.push(createPowerAppsInlineRibbonModule({ ...parameters.inlineRibbon, getRecordCommands: props.getRecordCommands }));
    }
    return <PcfDatasetControlGrid modules={modules} />;
};
