import { useMemo } from "react";
import type { IDataProvider } from "@talxis/client-libraries";
import { DatasetControl } from "@controls/dataset-control";
import { Labels, LabelsProvider } from "@labels";
import { useDataProviderEvents } from "@controls/dataset-control/adapters/root";
import { IRecordSelectorComponents } from "./components";
import { TemplatesUi } from "../../ui";

export interface IRecordSelectorProps {
    /** The records to offer, searched and paged through the provider itself. */
    createProvider: () => IDataProvider;
    /** Called with the chosen record's id. */
    onRecordSelected: (recordId: string) => void;
    labels?: { searchPlaceholder?: string; noRecordsFound?: string };
    components?: IRecordSelectorComponents;
}

const RecordSelectorList = (props: Pick<IRecordSelectorProps, 'onRecordSelected' | 'components'>) => {
    const provider = useDataProviderEvents(['onNewDataLoaded']);
    const primaryNameAttribute = provider.getMetadata().PrimaryNameAttribute;
    const records = provider.getRecords().map(record => ({ id: record.getRecordId(), name: record.getFormattedValue(primaryNameAttribute) ?? undefined }));
    return <TemplatesUi.RecordSelector.List records={records} onRecordSelected={props.onRecordSelected} components={props.components?.list} />;
};

/** A searchable, paged, virtualized single-record picker over any provider. */
export const RecordSelector = (props: IRecordSelectorProps) => {
    const { searchPlaceholder, noRecordsFound } = props.labels ?? {};
    const labels = useMemo((): Labels => ({
        ...(searchPlaceholder && { 'quickFind.searchPlaceholder': searchPlaceholder }),
        ...(noRecordsFound && { 'emptyState.noRecordsFound': noRecordsFound }),
    }), [searchPlaceholder, noRecordsFound]);

    return <TemplatesUi.RecordSelector.Frame components={props.components?.frame}>
        {parts => <LabelsProvider labels={labels}>
            <DatasetControl.Root height='100%' onLoad={async () => ({ provider: props.createProvider() })}>
                <DatasetControl.Header components={parts.header}>
                    <DatasetControl.Header.Start>
                        <DatasetControl.QuickFind components={parts.quickFind} />
                    </DatasetControl.Header.Start>
                </DatasetControl.Header>
                <DatasetControl.Body>
                    <DatasetControl.EmptyState>
                        <RecordSelectorList onRecordSelected={props.onRecordSelected} components={props.components} />
                    </DatasetControl.EmptyState>
                </DatasetControl.Body>
                <DatasetControl.Footer>
                    <DatasetControl.Footer.End>
                        <DatasetControl.Pagination />
                    </DatasetControl.Footer.End>
                </DatasetControl.Footer>
            </DatasetControl.Root>
        </LabelsProvider>}
    </TemplatesUi.RecordSelector.Frame>;
};
