import React, { useMemo } from 'react';
import { IColumn, IDataProvider } from '@talxis/client-libraries';
import type { IDatasetControlViewColumn } from '@controls/dataset-control/runtime/interfaces';
import { useLabels } from '@labels';
import { NotificationMessageBar } from '@ui';
import { PcfRoot } from '../../root';
import type { IPcfBindingConfig } from './PcfBindingEntry';
import { renderOverride } from './PcfBindingTranslations';
import { PCF_BINDING_LABELS } from './labels';
import { getPcfBindingEntryStyles } from './styles';

/** What both binding entries hand their frame. */
export interface IPcfBindingFrameProps {
    context: ComponentFramework.Context<any>;
    height?: string;
    /** Where the control keeps its state, such as the open view, for the next mount. */
    state?: ComponentFramework.Dictionary;
    /** Shows a message instead of the control while the form's record is not saved yet. */
    isUnsavedRecord?: boolean;
}

/** The frame props `renderFrame` reads from the PCF's context. */
export type PcfBindingFrameContextPropName = 'context' | 'height';

/** A frame's control in its PCF's context, or a message while the form's record is not saved yet. */
export const PcfBindingFrameRoot = (props: Pick<IPcfBindingFrameProps, 'context' | 'state' | 'isUnsavedRecord'> & { children: React.ReactNode }) => {
    const styles = useMemo(() => getPcfBindingEntryStyles(), []);
    return <PcfRoot context={props.context} state={props.state} className={styles.frameRoot}>
        {props.isUnsavedRecord ? <UnsavedRecordMessage /> : props.children}
    </PcfRoot>;
};

const UnsavedRecordMessage = () => {
    const labels = useLabels(PCF_BINDING_LABELS);
    return <NotificationMessageBar messages={[{ level: 'INFO', text: labels.get('pcfDatasetControl.unsavedRecord') }]} />;
};

/** Lays each definition over the provider's column of the same name and adds the addable ones it lacks. */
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
export const applyMetadata = (provider: IDataProvider, metadata: IPcfBindingConfig['metadata']): void => {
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
