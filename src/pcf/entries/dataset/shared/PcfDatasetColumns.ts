import { Liquid } from 'liquidjs';
import type { IColumn, IDataProvider } from '@talxis/client-libraries';
import type { IDatasetControlViewColumn } from '@controls/dataset-control/runtime/interfaces';
import type { PcfDatasetMetadata } from './PcfDatasetConfig';

const LIQUID = new Liquid();

/** Lays definitions over the provider's columns by name and adds the addable ones it lacks. */
export const addColumnDefinitions = (provider: IDataProvider, definitions: IDatasetControlViewColumn[], addable: IDatasetControlViewColumn[] = []): void => {
    const definitionsByName = new Map(definitions.map(column => [column.name, toColumnDefinition(column)]));
    const addableDefinitions = addable.map(toColumnDefinition);
    provider.hooks.availableColumns.add((columns, options) => {
        if (options?.entityName) {
            return;
        }
        columns.forEach((column, index) => {
            const definition = definitionsByName.get(column.name);
            if (definition) {
                const rendered = renderOverride(definition, column);
                columns[index] = { ...column, ...rendered, metadata: { ...column.metadata, ...rendered.metadata } as IColumn['metadata'] };
            }
        });
        for (const column of addableDefinitions) {
            if (!columns.some(existing => existing.name === column.name)) {
                columns.push(renderOverride(column, undefined));
            }
        }
    });
};

//set once Dataverse's has loaded, so the binding can read Dataverse's values
export const applyMetadata = (provider: IDataProvider, metadata: PcfDatasetMetadata | undefined): void => {
    if (metadata) {
        const loaded = provider.getMetadata();
        provider.setMetadata({ ...loaded, ...renderOverride(metadata, loaded) });
    }
};

//the provider loads the fetchXml's own attributes hidden
export const showColumn = (column: IDatasetControlViewColumn, loaded: IDatasetControlViewColumn | undefined): IDatasetControlViewColumn =>
    ({ ...loaded, isHidden: false, ...renderOverride(column, loaded) });

//where and how a view shows the column is the view's own
const toColumnDefinition = ({ isHidden, order, grouping, aggregation, ...definition }: IDatasetControlViewColumn): IColumn => definition as IColumn;

/** A copy of the override with its `{{ field }}` templates filled from the original. */
const renderOverride = <T>(override: T, original: unknown): T => renderValue(override, original, original) as T;

const renderValue = (value: unknown, scope: unknown, original: unknown): unknown => {
    if (typeof value === 'string') {
        return value.includes('{{') ? renderTemplate(value, scope) : value;
    }
    if (Array.isArray(value)) {
        const originals = Array.isArray(original) ? original : [];
        return value.map((item, index) => {
            //an option is matched by its value, not by where it sits
            const match = isOption(item) ? originals.find(option => isOption(option) && option.Value === item.Value) : originals[index];
            return renderValue(item, match, match);
        });
    }
    if (value && typeof value === 'object') {
        const originalObject = original && typeof original === 'object' ? original as Record<string, unknown> : {};
        return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, renderValue(item, originalObject, originalObject[key])]));
    }
    return value;
};

const renderTemplate = (template: string, scope: unknown): string => {
    try {
        return LIQUID.parseAndRenderSync(template, scope && typeof scope === 'object' ? scope as object : {});
    }
    catch {
        return template;
    }
};

const isOption = (value: unknown): value is { Value: unknown } => !!value && typeof value === 'object' && 'Value' in value;
