import { GridApi } from "ag-grid-community";
import { IDataProvider, IFieldValidationResult, IRecord } from "@talxis/client-libraries";
import { HookRegistry, IHookPoint } from "@core";
import type { IGrid } from "../grid";
import { listenToGridApi } from "../grid/listenToGridApi";

/** A hook over whether a record's value in a column is valid. */
export type GridValidationHook = (result: IFieldValidationResult, parameters: { record: IRecord; columnName: string }) => void;

export interface IGridValidationParameters {
    grid: IGrid;
}

export interface IGridValidationHooks {
    /** Every column of every record. */
    readonly result: IHookPoint<GridValidationHook>;
}

/** What the grid says about the values its records hold, registered into each record it loads. */
export interface IGridValidation {
    readonly hooks: IGridValidationHooks;
    /** Whether the record's value in the column is valid, after the `result` hooks. */
    get(parameters: { record: IRecord; columnName: string }): IFieldValidationResult;
}

export class GridValidation implements IGridValidation {
    private _grid: IGrid;
    public readonly hooks = {
        result: new HookRegistry<GridValidationHook>({ onChange: () => this._onHooksChanged() }),
    };
    private _validatedColumnNames = new Set<string>();
    //once set, every column stays registered: an expression cannot be taken off a record
    private _hasHooks = false;
    private _isDestroyed = false;

    constructor(parameters: IGridValidationParameters) {
        this._grid = parameters.grid;
        this._grid.services.observe('gridApi', gridApi => this._onGridApiAvailable(gridApi));
    }

    public get(parameters: { record: IRecord; columnName: string }): IFieldValidationResult {
        const result: IFieldValidationResult = { error: false, errorMessage: '' };
        //the record keeps the expression after the grid is gone
        if (this._isDestroyed) {
            return result;
        }
        this.hooks.result.apply(result, parameters);
        return result;
    }

    private _onHooksChanged(): void {
        this._hasHooks = true;
        this._syncValidatedColumns();
    }

    private _onGridApiAvailable(gridApi: GridApi<IRecord>): () => void {
        this._syncValidatedColumns();
        const stopGridApi = listenToGridApi(gridApi, { newColumnsLoaded: this._onNewColumnsLoaded });
        const stopProvider = this._provider.addEventListener('onRecordLoaded', this._onRecordLoaded);
        return () => {
            stopGridApi();
            stopProvider();
        };
    }

    private _onNewColumnsLoaded = (): void => {
        this._syncValidatedColumns();
    };

    /** Leaves the records' validators in place but has them answer valid from now on. */
    public destroy(): void {
        this._isDestroyed = true;
    }

    //a reload clears a record's fields, and the expressions set on them
    private _onRecordLoaded = (record: IRecord): void => {
        this._validatedColumnNames.forEach(columnName => this._setValidation(record, columnName));
    };

    //only these columns: an expression set elsewhere on any other column is left alone
    private _syncValidatedColumns(): void {
        const columnNames = this._getValidatedColumnNames();
        const added = columnNames.filter(columnName => !this._validatedColumnNames.has(columnName));
        added.forEach(columnName => this._validatedColumnNames.add(columnName));
        for (const record of this._provider.getRecords()) {
            added.forEach(columnName => this._setValidation(record, columnName));
        }
    }

    private _getValidatedColumnNames(): string[] {
        if (!this._hasHooks) {
            return [];
        }
        return this._provider.getColumns().map(column => column.name);
    }

    private _setValidation(record: IRecord, columnName: string): void {
        //an expression on a column the record lacks puts its provider into an error
        if (!record.getDataProvider().getColumnsMap()[columnName]) {
            return;
        }
        record.expressions.setValidationExpression(columnName, () => this.get({ record, columnName }));
    }

    private get _provider(): IDataProvider {
        return this._grid.provider;
    }
}
