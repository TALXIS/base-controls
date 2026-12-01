import React from 'react';
import { useDatasetControl } from '@controls/dataset-control';
import type { IGridColDef } from '@controls/grid';
import { createPcfDatasetControlGridModules, IPcfDatasetControlGridParameters, PcfDatasetControlGrid } from '../PcfDatasetControlGrid';
import type { IPcfDatasetBindingBodyProps } from './PcfDatasetBindingFrame';
import { createPowerAppsInlineRibbonModule, IPowerAppsInlineRibbonParameters } from './power-apps/PowerAppsInlineRibbon';
import { MAX_COMMAND_RECORDS } from './power-apps/PowerAppsDatasetBridge';

/** The grid's setup a view of the dataset binding carries in `control.parameters`. */
export interface IPcfDatasetBindingGridParameters extends IPcfDatasetControlGridParameters {
    /** Shows these host commands in the rows. */
    inlineRibbon?: Omit<IPowerAppsInlineRibbonParameters, 'getRecordCommands'>;
}

/** The bindings of the grid PCF that set up its grid. */
export type PcfDatasetBindingGridBinding = 'EnableEditing' | 'EnableAutoSave' | 'EnableSorting' | 'EnableFiltering' | 'EnableNavigation' | 'EnableOptionSetColors'
    | 'EnableZebra' | 'SelectableRows' | 'RowHeight' | 'EnableGrouping' | 'GroupingType' | 'EnableGroupedColumnsPinning' | 'DefaultExpandedGroupLevel'
    | 'EnableAggregation' | 'InlineRibbonButtonIds' | 'GridColumns';

type BindingValue = string | number | boolean | null | undefined;

/**
 * The grid's setup in a view's `control.parameters`, from the grid PCF's bindings.
 *
 * @param getBinding The value a binding has, as the host hands it: `'true'` and `'false'` or the value itself.
 */
export const getPcfDatasetBindingGridParameters = (getBinding: (name: PcfDatasetBindingGridBinding) => BindingValue): IPcfDatasetBindingGridParameters => {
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

const isUnset = (value: BindingValue): value is null | undefined | '' => value === null || value === undefined || value === '';

const toFlag = (value: BindingValue): boolean | undefined => isUnset(value) ? undefined : value === true || value === 'true';

const toNumber = (value: BindingValue): number | undefined => isUnset(value) || isNaN(Number(value)) ? undefined : Number(value);

const toSelectableRows = (value: BindingValue): IPcfDatasetBindingGridParameters['selectableRows'] => {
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

const toColDefs = (value: BindingValue): IGridColDef[] | undefined => {
    if (isUnset(value)) {
        return undefined;
    }
    const colDefs = JSON.parse(String(value));
    if (!Array.isArray(colDefs)) {
        throw new Error('The "GridColumns" binding must be a JSON array of column definitions.');
    }
    return colDefs;
};

const toGroupingType = (value: BindingValue): 'nested' | 'flat' | undefined => value === 'nested' || value === 'flat' ? value : undefined;

//a module spreads these over its defaults
const withoutUnset = <T extends object>(value: T): T => Object.fromEntries(Object.entries(value).filter(([, entry]) => entry !== undefined)) as T;

/** The grid a data-set-bound PCF draws, saving every edit as it is made. */
export const PcfDatasetBindingGrid = (props: IPcfDatasetBindingBodyProps) => {
    const parameters = (useDatasetControl().getView()?.control?.parameters ?? {}) as IPcfDatasetBindingGridParameters;
    //the host's commands act on at most this many records
    const maxSelectedRecords = Math.min(parameters.grouping?.maxSelectedRecords ?? MAX_COMMAND_RECORDS, MAX_COMMAND_RECORDS);
    const grouping = parameters.grouping && { ...parameters.grouping, maxSelectedRecords };
    const modules = createPcfDatasetControlGridModules({ ...parameters, grouping, enableAutoSave: true });
    if (parameters.inlineRibbon) {
        modules.push(createPowerAppsInlineRibbonModule({ ...parameters.inlineRibbon, getRecordCommands: props.getRecordCommands }));
    }
    return <PcfDatasetControlGrid modules={modules} />;
};
