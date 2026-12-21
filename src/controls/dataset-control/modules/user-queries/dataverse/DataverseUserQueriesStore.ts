import type { IDataProvider } from "@talxis/client-libraries";
import type { IUserQueriesStore, IUserQueryListItem, IUserQueryView } from "../interfaces";
import { DataverseUserQueriesProvider, IDataverseUserQueriesProviderParameters } from "./DataverseUserQueriesProvider";
import { renderViewsFetchXml } from "./fetchXml";

/** The user's views as records of a Dataverse table, read and written through the Web API. */
export class DataverseUserQueriesStore<TData = unknown> implements IUserQueriesStore<TData> {
    private _parameters: IDataverseUserQueriesProviderParameters;

    constructor(parameters: IDataverseUserQueriesProviderParameters) {
        this._parameters = parameters;
    }

    public async getViews(): Promise<IUserQueryListItem[]> {
        const { name, isDefault } = this._parameters.table.fieldMapping;
        const entities = await this._retrieveViews(isDefault ? [name, isDefault] : [name]);
        return entities.map(entity => ({ id: entity[this._getPrimaryIdAttribute()], name: entity[name] ?? '', default: isDefault ? entity[isDefault] === true : undefined }));
    }

    public async getView(viewId: string, _provider: IDataProvider): Promise<IUserQueryView<TData>> {
        const { name, fieldMapping } = this._parameters.table;
        const entity = await window.Xrm.WebApi.retrieveRecord(name, viewId, `?$select=${fieldMapping.layout}`);
        return readLayout<TData>(entity[fieldMapping.layout]);
    }

    public async createView(viewName: string, view: IUserQueryView<TData>): Promise<string> {
        const { table, entityName, recordId } = this._parameters;
        const { name, layout, returnedTypeCode, recordId: recordIdAttribute } = table.fieldMapping;
        const entity: Record<string, unknown> = { [name]: viewName, [layout]: JSON.stringify(view), [returnedTypeCode]: entityName };
        if (recordIdAttribute) {
            entity[recordIdAttribute] = recordId ?? null;
        }
        const result = await window.Xrm.WebApi.createRecord(table.name, entity);
        return result.id;
    }

    public async updateView(viewId: string, view: IUserQueryView<TData>): Promise<void> {
        const { name, fieldMapping } = this._parameters.table;
        await window.Xrm.WebApi.updateRecord(name, viewId, { [fieldMapping.layout]: JSON.stringify(view) });
    }

    //only the views whose flag changes are written
    public async setDefaultView(viewId: string | undefined): Promise<void> {
        const { table } = this._parameters;
        const { isDefault } = table.fieldMapping;
        if (!isDefault) {
            throw new Error(`The table ${table.name} maps no isDefault column to keep the default view in.`);
        }
        const primaryIdAttribute = this._getPrimaryIdAttribute();
        const changed = (await this._retrieveViews([isDefault])).filter(entity => (entity[isDefault] === true) !== (entity[primaryIdAttribute] === viewId));
        await Promise.all(changed.map(entity => window.Xrm.WebApi.updateRecord(table.name, entity[primaryIdAttribute], { [isDefault]: entity[primaryIdAttribute] === viewId })));
    }

    public createManageProvider(): IDataProvider {
        return new DataverseUserQueriesProvider(this._parameters);
    }

    private async _retrieveViews(attributes: string[]): Promise<{ [attribute: string]: any }[]> {
        const fetchXml = renderViewsFetchXml(this._parameters, attributes);
        const result = await window.Xrm.WebApi.retrieveMultipleRecords(this._parameters.table.name, `?fetchXml=${encodeURIComponent(fetchXml)}`);
        return result.entities;
    }

    //Dataverse names a table's primary key after the table
    private _getPrimaryIdAttribute(): string {
        return `${this._parameters.table.name}id`;
    }
}

//an older layout keeps its data beside the columns, or holds only the data
const readLayout = <TData,>(json: string | null): IUserQueryView<TData> => {
    const { columns, linking, grouping, data, control, ...rest } = json ? JSON.parse(json) : {};
    //an older layout keeps the type in the grid's parameters
    const type = grouping?.type ?? control?.parameters?.grouping?.type;
    return { columns: Array.isArray(columns) ? columns : [], linking, grouping: type ? { type } : undefined, data: data ?? rest, control };
};
