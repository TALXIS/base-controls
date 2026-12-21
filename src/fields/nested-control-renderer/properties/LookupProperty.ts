import { FieldValue, PromiseCache } from "@talxis/client-libraries";
import { Property } from "./Property";
import { ILookupProperty } from "@pcf/interfaces";

const LookupCache = new PromiseCache();

/** Loads the entity's default view of a query type, the lookup's by default. */
export const getDefaultLookupViews = async (webAPI: ComponentFramework.WebApi, entityName: string, __queryType: number = 64) => {
    const cacheKey = `${entityName}_${__queryType}`
    const result = await LookupCache.get(cacheKey, async () => {
        const response = await webAPI.retrieveMultipleRecords('savedquery', `?$filter=returnedtypecode eq '${entityName}' and querytype eq ${__queryType} and isdefault eq true&$select=name,savedqueryid,fetchxml`);
        return response.entities[0];
    })
    return [
        {
            isDefault: true,
            viewName: result.name,
            viewId: result.savedqueryid,
            fetchXml: result.fetchxml
        }
    ]
}

export class LookupProperty extends Property {

    public getParameter(): ILookupProperty {
        const value = this.getValue() ?? [];
        return {
            raw: value,
            formatted: this.getFormattedValue(),
            getAllViews: (entityName: string, __queryType?: number) => getDefaultLookupViews(this.parentPcfContext.webAPI, entityName, __queryType),
            attributes: <any>this.attributeMetadata ?? {
                Targets: [],
            }
        }
    }
}
