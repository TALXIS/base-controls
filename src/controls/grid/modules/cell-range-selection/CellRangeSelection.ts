import { ColDef, Column, FillOperationParams } from "ag-grid-community";
import { DataType, DataTypes, IRecord } from "@talxis/client-libraries";
import dayjs, { ManipulateType } from "dayjs";
import type { IGrid } from "../../runtime/grid";
import { IGridAgGridOptions } from "../../runtime/grid";
import { GRID_MODULE_PRIORITY } from "../priorities";
import { IGridCellRangeSelectionOptions } from "./createCellRangeSelectionModule";
import { FILL_MODIFIER_ATTRIBUTE, getCellRangeSelectionStyles } from "./styles";

const FRACTION_DATA_TYPES: DataType[] = [DataTypes.Decimal, DataTypes.Currency];
const NUMBER_DATA_TYPES: DataType[] = [...FRACTION_DATA_TYPES, DataTypes.WholeNone, DataTypes.WholeDuration];
const DATE_DATA_TYPES: DataType[] = [DataTypes.DateAndTimeDateOnly, DataTypes.DateAndTimeDateAndTime];
//a step that fits whole months is one of months
const DATE_STEP_UNITS: ManipulateType[] = ['month', 'day', 'minute'];
//two columns of one such type can offer different options or tables
const REFERENCE_DATA_TYPES: DataType[] = [
    DataTypes.OptionSet, DataTypes.MultiSelectOptionSet, DataTypes.LookupSimple, DataTypes.LookupOwner, DataTypes.LookupCustomer, DataTypes.LookupRegarding,
];
const FILL_DATA_TYPES: DataType[] = [
    ...NUMBER_DATA_TYPES, ...DATE_DATA_TYPES, ...REFERENCE_DATA_TYPES,
    DataTypes.SingleLineText, DataTypes.SingleLineTextArea, DataTypes.SingleLineEmail, DataTypes.SingleLinePhone, DataTypes.SingleLineUrl, DataTypes.Multiple,
    DataTypes.TwoOptions, DataTypes.WholeLanguage, DataTypes.WholeTimeZone,
];

export interface ICellRangeSelectionParameters {
    grid: IGrid;
    options?: IGridCellRangeSelectionOptions;
}

/** Cells highlighted by dragging across them. */
export class CellRangeSelection {
    private _grid: IGrid;
    private _options?: IGridCellRangeSelectionOptions;
    private _agGridCellSelection?: true | IGridCellRangeSelectionOptions;

    constructor(parameters: ICellRangeSelectionParameters) {
        this._grid = parameters.grid;
        this._options = parameters.options;
        this._addHooks();
    }

    private _addHooks(): void {
        this._grid.hooks.agGridOptions.add(this._onAgGridOptions, GRID_MODULE_PRIORITY.cellRangeSelection);
        if (this._options?.handle?.mode === 'fill') {
            this._grid.columns.hooks.definitions.add(this._onColumnDefinitions, GRID_MODULE_PRIORITY.cellRangeSelection);
            this._grid.theme.hooks.styles.add(result => result.styles.push(getCellRangeSelectionStyles()), GRID_MODULE_PRIORITY.cellRangeSelection);
            this._grid.services.observe('gridRoot', gridRoot => this._trackFillModifier(gridRoot));
        }
    }

    /** Marks the grid while the modifier is held, for the handle's cursor to show it. */
    private _trackFillModifier(gridRoot: HTMLElement): () => void {
        const controller = new AbortController();
        const options = { capture: true, signal: controller.signal };
        const onModifierChange = (event: KeyboardEvent | PointerEvent) => gridRoot.toggleAttribute(FILL_MODIFIER_ATTRIBUTE, event.altKey);
        gridRoot.ownerDocument.addEventListener('keydown', onModifierChange, options);
        gridRoot.ownerDocument.addEventListener('keyup', onModifierChange, options);
        //a key released in another window is heard only here
        gridRoot.ownerDocument.addEventListener('pointermove', onModifierChange, options);
        return () => controller.abort();
    }

    private _onColumnDefinitions = (columnDefs: ColDef<IRecord>[]): void => {
        const columns = this._grid.provider.getColumnsMap();
        for (const colDef of columnDefs) {
            if (columns[colDef.colId!]) {
                colDef.suppressFillHandle = !this._isFillable(colDef.colId!);
            }
        }
    };

    private _onAgGridOptions = (result: IGridAgGridOptions): void => {
        //AG Grid applies an option again when its reference changes
        this._agGridCellSelection ??= this._getAgGridCellSelection();
        result.options.cellSelection = this._agGridCellSelection;
    };

    private _getAgGridCellSelection(): true | IGridCellRangeSelectionOptions {
        const handle = this._options?.handle;
        if (handle?.mode !== 'fill') {
            return this._options ?? true;
        }
        if (!this._grid.modules.find('editing')) {
            return { ...this._options, handle: undefined };
        }
        return { ...this._options, handle: { setFillValue: this._onSetFillValue, ...handle } };
    }

    private _onSetFillValue = (parameters: FillOperationParams<IRecord>): unknown => {
        const { column, currentIndex, event, initialValues, rowNode, skipCell, useDefault, useValue } = parameters;
        //a wider selection or a sideways fill can reach such a column
        if (!this._isFillable(column.getColId())) {
            return skipCell();
        }
        const sourceIndex = currentIndex % initialValues.length;
        const sourceValue = initialValues[sourceIndex];
        const sourceColumns = this._getSourceColumns(parameters);
        const sourceColumn = sourceColumns[sourceIndex % sourceColumns.length];
        if (this._isSeries(initialValues, sourceColumns, column)) {
            //holding Alt repeats several numbers
            return event.altKey && initialValues.length > 1 ? useValue(sourceValue) : useDefault();
        }
        if (this._holdsSameValues(sourceColumn, column)) {
            return useValue(this._getNextDate(parameters, sourceColumns) ?? sourceValue);
        }
        //AG Grid leaves `initialFormattedValues` empty
        const text = rowNode.data && this._grid.fields.get(rowNode.data, sourceColumn.getColId()).getFormattedValue();
        const result = this._grid.modules.get('editing').parse(text ?? '', column.getColId());
        return result.success ? useValue(result.value) : skipCell();
    };

    private _isFillable(columnName: string): boolean {
        const column = this._grid.provider.getColumnsMap()[columnName];
        return !!column?.dataType && FILL_DATA_TYPES.includes(column.dataType) && !column.grouping?.isGrouped;
    }

    /** The column of each value filled from, in the order they are filled. */
    private _getSourceColumns(parameters: FillOperationParams<IRecord>): Column[] {
        const { api, column, direction } = parameters;
        if (direction === 'up' || direction === 'down') {
            return [column];
        }
        //AG Grid widens the selection once the fill is over
        const columns = api.getCellRanges()?.[0]?.columns ?? [column];
        return direction === 'left' ? [...columns].reverse() : columns;
    }

    /** Whether AG Grid may continue these values as numbers in the column. */
    private _isSeries(values: unknown[], sourceColumns: Column[], column: Column): boolean {
        if (![column, ...sourceColumns].every(entry => this._isOfType(entry, NUMBER_DATA_TYPES))) {
            return false;
        }
        const takesFractions = this._isOfType(column, FRACTION_DATA_TYPES);
        return values.every(value => takesFractions ? typeof value === 'number' : Number.isInteger(value));
    }

    /** The date a series continues with, `undefined` where the source cells are repeated. */
    private _getNextDate(parameters: FillOperationParams<IRecord>, sourceColumns: Column[]): Date | undefined {
        const { column, currentIndex, direction, event, initialValues } = parameters;
        const isSeries = event.altKey === (initialValues.length === 1);
        if (!isSeries || ![column, ...sourceColumns].every(entry => this._isOfType(entry, DATE_DATA_TYPES)) || !initialValues.every(value => value instanceof Date)) {
            return undefined;
        }
        const dates = initialValues.map(value => dayjs(value));
        const position = dates.length + currentIndex;
        if (dates.length === 1) {
            return dates[0].add(direction === 'up' || direction === 'left' ? -position : position, 'day').toDate();
        }
        for (const unit of DATE_STEP_UNITS) {
            const step = dates[1].diff(dates[0], unit);
            if (step !== 0 && dates.every((date, index) => date.isSame(dates[0].add(step * index, unit)))) {
                return dates[0].add(step * position, unit).toDate();
            }
        }
        return undefined;
    }

    private _holdsSameValues(source: Column, target: Column): boolean {
        if (source === target) {
            return true;
        }
        return this._getDataType(source) === this._getDataType(target) && !this._isOfType(target, REFERENCE_DATA_TYPES);
    }

    private _isOfType(column: Column, dataTypes: DataType[]): boolean {
        const dataType = this._getDataType(column);
        return !!dataType && dataTypes.includes(dataType);
    }

    private _getDataType(column: Column): DataType | undefined {
        return this._grid.provider.getColumnsMap()[column.getColId()]?.dataType;
    }
}
