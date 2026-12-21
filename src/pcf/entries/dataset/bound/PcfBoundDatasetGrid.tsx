import React from 'react';
import { useDatasetControl } from '@controls/dataset-control';
import type { IGridColDef } from '@controls/grid';
import { createPcfDatasetGridModules, IPcfDatasetGridParameters, PcfDatasetGrid } from '../shared/PcfDatasetGrid';
import { isUnset, PcfFlagProperty, toFlag, withoutUnset } from '../shared/PcfDatasetInputs';
import type { IPcfBoundDatasetControlRenderProps } from './PcfBoundDatasetControl';
import type { PcfBoundDatasetBindingValue } from './PcfBoundDatasetBindings';
import { createInlineRibbonModule, IInlineRibbonParameters } from './InlineRibbon';

/** `IPcfDatasetGridParameters` with the host's commands in the rows. */
export interface IPcfBoundDatasetGridParameters extends IPcfDatasetGridParameters {
    /** Shows these host commands in the rows. */
    inlineRibbon?: Omit<IInlineRibbonParameters, 'getRecordCommands'>;
}

/** The manifest inputs that set up the grid of a bound PCF. */
export interface IPcfBoundDatasetGridInputs {
    /** AG Grid Enterprise license key. */
    LicenseKey?: ComponentFramework.PropertyTypes.StringProperty;
    RowHeight?: ComponentFramework.PropertyTypes.WholeNumberProperty;
    EnableEditing?: PcfFlagProperty;
    EnableAutoSave?: PcfFlagProperty;
    EnableSorting?: PcfFlagProperty;
    EnableFiltering?: PcfFlagProperty;
    EnableNavigation?: PcfFlagProperty;
    EnableOptionSetColors?: PcfFlagProperty;
    EnableZebra?: PcfFlagProperty;
    SelectableRows?: ComponentFramework.PropertyTypes.EnumProperty<'none' | 'single' | 'multiple'>;
    EnableGrouping?: PcfFlagProperty;
    GroupingType?: ComponentFramework.PropertyTypes.EnumProperty<'nested' | 'flat'>;
    EnableGroupedColumnsPinning?: PcfFlagProperty;
    DefaultExpandedGroupLevel?: ComponentFramework.PropertyTypes.WholeNumberProperty;
    EnableAggregation?: PcfFlagProperty;
    EnableCellRangeSelection?: PcfFlagProperty;
    EnableClipboard?: PcfFlagProperty;
    /** Turns cell range selection on as well; the handle shows only with editing. */
    EnableFillHandle?: PcfFlagProperty;
    /** Comma-separated ids of the host's commands shown in the rows. */
    InlineRibbonButtonIds?: ComponentFramework.PropertyTypes.StringProperty;
    /** JSON AG Grid column definitions, laid by `colId` over how the grid draws its columns. */
    GridColumns?: ComponentFramework.PropertyTypes.StringProperty;
}

/** A bound PCF's grid setup for `control.parameters`, from its manifest inputs. */
export const getPcfBoundDatasetGridParameters = (inputs: IPcfBoundDatasetGridInputs): IPcfBoundDatasetGridParameters => {
    const getBinding = (name: keyof IPcfBoundDatasetGridInputs): PcfBoundDatasetBindingValue => inputs[name]?.raw;
    const flag = (name: keyof IPcfBoundDatasetGridInputs) => toFlag(getBinding(name));
    const number = (name: keyof IPcfBoundDatasetGridInputs) => toNumber(getBinding(name));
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
        grouping: withoutUnset({
            enableUserGrouping: !!flag('EnableGrouping'),
            pinGroupedColumns: flag('EnableGroupedColumnsPinning'),
            defaultExpandedLevel: number('DefaultExpandedGroupLevel'),
        }),
        aggregation: { enableUserAggregation: !!flag('EnableAggregation') },
        cellRangeSelection: flag('EnableFillHandle') ? { handle: { mode: 'fill' } } : flag('EnableCellRangeSelection') ? {} : undefined,
        clipboard: flag('EnableClipboard') ? {} : undefined,
        inlineRibbon: commandButtonIds.length > 0 ? { commandButtonIds } : undefined,
        colDefs: toColDefs(getBinding('GridColumns')),
    });
};

const toNumber = (value: PcfBoundDatasetBindingValue): number | undefined => isUnset(value) || isNaN(Number(value)) ? undefined : Number(value);

const toSelectableRows = (value: PcfBoundDatasetBindingValue): IPcfBoundDatasetGridParameters['selectableRows'] => {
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

const toColDefs = (value: PcfBoundDatasetBindingValue): IGridColDef[] | undefined => {
    if (isUnset(value)) {
        return undefined;
    }
    const colDefs = JSON.parse(String(value));
    if (!Array.isArray(colDefs)) {
        throw new Error('The "GridColumns" binding must be a JSON array of column definitions.');
    }
    return colDefs;
};

/** The grid of a bound PCF: `PcfDatasetGrid` with the host's commands in its rows. */
export const PcfBoundDatasetGrid = (props: Pick<IPcfBoundDatasetControlRenderProps, 'getRecordCommands'>) => {
    const datasetControl = useDatasetControl();
    const parameters = (datasetControl.getView()?.control?.parameters ?? {}) as IPcfBoundDatasetGridParameters;
    const modules = createPcfDatasetGridModules(parameters, datasetControl.provider.getColumns());
    if (parameters.inlineRibbon) {
        modules.push(createInlineRibbonModule({ ...parameters.inlineRibbon, getRecordCommands: props.getRecordCommands }));
    }
    return <PcfDatasetGrid modules={modules} />;
};
