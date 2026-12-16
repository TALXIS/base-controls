import React from 'react';
import { useDatasetControl } from '@controls/dataset-control';
import type { IGridColDef } from '@controls/grid';
import { createPcfDatasetControlGridModules, IPcfDatasetControlGridParameters, PcfDatasetControlGrid } from '../PcfDatasetControlGrid';
import type { IPcfHostDatasetBodyProps } from './PcfHostDatasetFrame';
import type { PcfHostDatasetValue } from './PcfHostDataset';
import { createInlineRibbonModule, IInlineRibbonParameters } from './InlineRibbon';

/** The grid's setup a view of the host data-set carries in `control.parameters`. */
export interface IPcfHostDatasetGridParameters extends IPcfDatasetControlGridParameters {
    /** Shows these host commands in the rows. */
    inlineRibbon?: Omit<IInlineRibbonParameters, 'getRecordCommands'>;
}

type Flag = ComponentFramework.PropertyTypes.EnumProperty<'true' | 'false'>;

/** The bindings of the grid PCF that set up its grid. */
export interface IPcfHostDatasetGridInputs {
    /** AG Grid Enterprise license key. */
    LicenseKey?: ComponentFramework.PropertyTypes.StringProperty;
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
    EnableCellRangeSelection?: Flag;
    EnableClipboard?: Flag;
    /** Turns cell range selection on as well; the handle shows only with editing. */
    EnableFillHandle?: Flag;
    /** Comma-separated ids of the host's commands shown in the rows. */
    InlineRibbonButtonIds?: ComponentFramework.PropertyTypes.StringProperty;
    /** JSON AG Grid column definitions, laid by `colId` over how the grid draws its columns. */
    GridColumns?: ComponentFramework.PropertyTypes.StringProperty;
}

/** The grid's setup in a view's `control.parameters`, from the grid PCF's bindings. */
export const getPcfHostDatasetGridParameters = (inputs: IPcfHostDatasetGridInputs): IPcfHostDatasetGridParameters => {
    const getBinding = (name: keyof IPcfHostDatasetGridInputs): PcfHostDatasetValue => inputs[name]?.raw;
    const flag = (name: keyof IPcfHostDatasetGridInputs) => toFlag(getBinding(name));
    const number = (name: keyof IPcfHostDatasetGridInputs) => toNumber(getBinding(name));
    const commandButtonIds = String(getBinding('InlineRibbonButtonIds') ?? '').split(',').map(id => id.trim()).filter(Boolean);
    return withoutUnset({
        licenseKey: String(getBinding('LicenseKey') ?? '').trim() || undefined,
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
            pinGroupedColumns: flag('EnableGroupedColumnsPinning'),
            defaultExpandedLevel: number('DefaultExpandedGroupLevel'),
        }) : undefined,
        aggregation: flag('EnableAggregation') ? {} : undefined,
        cellRangeSelection: flag('EnableFillHandle') ? { handle: { mode: 'fill' } } : flag('EnableCellRangeSelection') ? {} : undefined,
        clipboard: flag('EnableClipboard') ? {} : undefined,
        inlineRibbon: commandButtonIds.length > 0 ? { commandButtonIds } : undefined,
        colDefs: toColDefs(getBinding('GridColumns')),
    });
};

const isUnset = (value: PcfHostDatasetValue): value is null | undefined | '' => value === null || value === undefined || value === '';

const toFlag = (value: PcfHostDatasetValue): boolean | undefined => isUnset(value) ? undefined : value === true || value === 'true';

const toNumber = (value: PcfHostDatasetValue): number | undefined => isUnset(value) || isNaN(Number(value)) ? undefined : Number(value);

const toSelectableRows = (value: PcfHostDatasetValue): IPcfHostDatasetGridParameters['selectableRows'] => {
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
    return 'single';
};

const toColDefs = (value: PcfHostDatasetValue): IGridColDef[] | undefined => {
    if (isUnset(value)) {
        return undefined;
    }
    const colDefs = JSON.parse(String(value));
    if (!Array.isArray(colDefs)) {
        throw new Error('The "GridColumns" binding must be a JSON array of column definitions.');
    }
    return colDefs;
};

//a module spreads these over its defaults
const withoutUnset = <T extends object>(value: T): T => Object.fromEntries(Object.entries(value).filter(([, entry]) => entry !== undefined)) as T;

/** The grid a data-set-bound PCF draws, set up by the open view's `control.parameters`. */
export const PcfHostDatasetGrid = (props: IPcfHostDatasetBodyProps) => {
    const parameters = (useDatasetControl().getView()?.control?.parameters ?? {}) as IPcfHostDatasetGridParameters;
    const modules = createPcfDatasetControlGridModules(parameters);
    if (parameters.inlineRibbon) {
        modules.push(createInlineRibbonModule({ ...parameters.inlineRibbon, getRecordCommands: props.getRecordCommands }));
    }
    return <PcfDatasetControlGrid modules={modules} />;
};
