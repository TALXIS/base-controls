import { DataType, DataTypes, IColumn } from "@talxis/client-libraries";
import { BaseControls } from "@pcf";
import { getDefaultLookupViews } from "@fields/nested-control-renderer/properties/LookupProperty";
import { IGridValueRendererParameters } from "../../value-renderer";
import type { IPcfContext } from "@pcf/interfaces";
import type { ISettings } from "../../../runtime/settings";
import { IGridField } from "../../../runtime/fields";
import type { ICell } from "../root/Cell";

export interface IFieldControlParameters {
    pcfContext: IPcfContext;
    settings: ISettings;
    /** The field this draws. */
    field: IGridField;
    /** The cell it draws in, whose column definition says how. */
    cell: ICell;
    takesInput?: boolean;
}

/** What a cell bound to a record's column draws with. */
export interface IFieldControl {
    getField(): IGridField;
    /** The column as this record's own provider has it. */
    getColumn(): IColumn;
    /** The control this column's data type asks for. */
    getControlName(): string;
    /** What the field adds to the parameters a control is drawn with. */
    getParameters(): Partial<IGridValueRendererParameters>;
}

export class FieldControl implements IFieldControl {
    private _pcfContext: IPcfContext;
    private _settings: ISettings;
    private _field: IGridField;
    private _cell: ICell;
    private _takesInput: boolean;

    constructor(parameters: IFieldControlParameters) {
        this._pcfContext = parameters.pcfContext;
        this._settings = parameters.settings;
        this._field = parameters.field;
        this._cell = parameters.cell;
        this._takesInput = !!parameters.takesInput;
    }

    public getField(): IGridField {
        return this._field;
    }

    public getColumn(): IColumn {
        return this._field.getColumn();
    }

    public getControlName(): string {
        const column = this.getColumn();
        switch (column.dataType) {
            //file and image draw whether or not the cell takes input
            case DataTypes.File:
            case DataTypes.Image: {
                return BaseControls.GridValueRenderer;
            }
        }
        return this._takesInput ? BaseControls.GetControlNameForDataType(column.dataType as DataType) : BaseControls.GridValueRenderer;
    }

    public getParameters(): Partial<IGridValueRendererParameters> {
        const column = this.getColumn();
        return {
            value: this._isLookup() ? { raw: this._field.getValue(), getAllViews: this._getAllViews } : { raw: this._field.getValue() },
            Column: { raw: column },
            EnableNavigation: { raw: this._isNavigationSupported(), type: DataTypes.TwoOptions },
            ...(column.metadata?.HoursPerDay !== undefined && { HoursPerDay: { raw: column.metadata.HoursPerDay } }),
        };
    }

    //a control hook can narrow the views a lookup searches
    private _getAllViews = (entityName: string, queryType?: number) => getDefaultLookupViews(this._pcfContext.webAPI, entityName, queryType);

    private _isLookup(): boolean {
        switch (this.getColumn().dataType) {
            case DataTypes.LookupSimple:
            case DataTypes.LookupOwner:
            case DataTypes.LookupCustomer:
            case DataTypes.LookupRegarding: {
                return true;
            }
        }
        return false;
    }

    /** Whether this column's value is one that can be followed at all. */
    private _isNavigationSupported(): boolean {
        if (!this._settings.isNavigationEnabled()) {
            return false;
        }
        const column = this.getColumn();
        switch (column.dataType) {
            case DataTypes.LookupCustomer:
            case DataTypes.LookupRegarding:
            case DataTypes.LookupOwner:
            case DataTypes.LookupSimple:
            case DataTypes.File:
            case DataTypes.Image:
            case DataTypes.SingleLineEmail:
            case DataTypes.SingleLineUrl:
            case DataTypes.SingleLinePhone: {
                return true;
            }
            default: {
                const metadata = this._field.getRecord().getDataProvider().getMetadata() as Xrm.Metadata.EntityMetadata | undefined;
                return this._isPrimary() || column.name === metadata?.PrimaryNameAttribute;
            }
        }
    }

    private _isPrimary(): boolean {
        return !!this._cell.getContext().isPrimary;
    }
}
