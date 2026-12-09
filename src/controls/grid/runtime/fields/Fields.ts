import { IRecord } from "@talxis/client-libraries";
import type { IGridServiceRegistry } from "..";
import { GridField, IGridField } from "./GridField";

export interface IFieldsParameters {
    services: IGridServiceRegistry;
}

/** Hands out the fields of the grid's records. */
export interface IFields {
    /** The same instance for as long as the record lives. */
    get(record: IRecord, columnName: string): IGridField;
}

export class Fields implements IFields {
    private _services: IGridServiceRegistry;
    private _fields = new WeakMap<IRecord, Map<string, IGridField>>();

    constructor(parameters: IFieldsParameters) {
        this._services = parameters.services;
    }

    public get(record: IRecord, columnName: string): IGridField {
        let fields = this._fields.get(record);
        if (!fields) {
            fields = new Map();
            this._fields.set(record, fields);
        }
        let field = fields.get(columnName);
        if (!field) {
            field = new GridField({ record: record, columnName: columnName, services: this._services });
            fields.set(columnName, field);
        }
        return field;
    }
}
