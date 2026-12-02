import { useState } from "react";
import { DatasetConstants, IAvailableRelatedColumn, IColumn } from "@talxis/client-libraries";
import { ErrorBoundary, useEventEmitter, useRerender } from "@core";
import { useLabels } from "@labels";
import { useOpenErrorDialog } from "@pcf";
import { ErrorMessageBar, IErrorMessageBarComponents } from "@ui/error-message-bar";
import { DatasetControlUi, IDatasetControlUiHeaderButtonComponents, IDatasetControlUiEditColumnsColumnListComponents, IDatasetControlUiEditColumnsPanelComponents, IDatasetControlUiEditColumnsSelectorComponents } from "../../ui";
import { useDataProviderEvents } from "@data";
import { useDatasetControlInternal } from "../root";
import { useProvidePart } from "@controls/runtime-host";
import { EDIT_COLUMNS_LABELS } from "./labels";
import { DatasetControlEditColumns, IDatasetControlEditColumnsEvents } from "../../runtime/parts/edit-columns/DatasetControlEditColumns";
import { IDatasetControlEditColumnsSessionEvents } from "../../runtime/parts/edit-columns/DatasetControlEditColumnsSession";

/** Replacements for the pieces of the column editor. */
export interface IEditColumnsComponents {
    /** The button that opens the editor. */
    button?: Partial<IDatasetControlUiHeaderButtonComponents>;
    /** The panel the editor sits in. */
    panel?: Partial<IDatasetControlUiEditColumnsPanelComponents>;
    /** The picker of the entity columns are added from. */
    scopeSelector?: Partial<IDatasetControlUiEditColumnsSelectorComponents<IAvailableRelatedColumn>>;
    /** The picker of the column to add. */
    columnSelector?: Partial<IDatasetControlUiEditColumnsSelectorComponents<IColumn>>;
    /** The list of the chosen columns. */
    columnList?: Partial<IDatasetControlUiEditColumnsColumnListComponents>;
    /** How a failed column or scope load looks. */
    errorMessage?: Partial<IErrorMessageBarComponents>;
}

/** Props for `DatasetControl.EditColumns`; the columns and related entities it offers come from the provider. */
export interface IEditColumnsProps {
    /** Replacements for the editor's pieces. */
    components?: IEditColumnsComponents;
}

const NO_COMPONENTS: IEditColumnsComponents = {};

/** The button that opens the column editor, and the editor while it is open. */
export const EditColumns = (props: IEditColumnsProps) => {
    const runtime = useDatasetControlInternal();
    const provider = useDataProviderEvents(['onLoading']);
    const editColumns = useProvidePart(runtime, 'editColumns', () => new DatasetControlEditColumns({ services: runtime.services, provider }));
    const labels = useLabels(EDIT_COLUMNS_LABELS);
    const openErrorDialog = useOpenErrorDialog();
    const components = props.components ?? NO_COMPONENTS;
    const { rerender } = useRerender();
    const [scopeVersion, setScopeVersion] = useState(0);
    //mounts the selectors again, which loads them again
    const [retryCount, setRetryCount] = useState(0);
    const [addedColumn, setAddedColumn] = useState<IColumn>();
    const session = editColumns.getSession();

    useEventEmitter<IDatasetControlEditColumnsEvents>(editColumns.events, 'onOpenChanged', rerender);
    useEventEmitter<IDatasetControlEditColumnsSessionEvents>(session?.events, 'onColumnsChanged', rerender);
    useEventEmitter<IDatasetControlEditColumnsSessionEvents>(session?.events, 'onColumnAdded', setAddedColumn);
    useEventEmitter<IDatasetControlEditColumnsSessionEvents>(session?.events, 'onScopeChanged', () => setScopeVersion(version => version + 1));
    useEventEmitter<IDatasetControlEditColumnsSessionEvents>(session?.events, 'onLoadFailed', rerender);
    useEventEmitter<IDatasetControlEditColumnsSessionEvents>(session?.events, 'onScopesLoaded', rerender);

    const retry = () => {
        session?.clearError();
        setRetryCount(count => count + 1);
    };

    const getTitle = (): string => {
        const collectionName = session?.getEntityDisplayName();
        return collectionName ? `${labels.get('editColumns.editColumns')}: ${collectionName}` : labels.get('editColumns.editColumns');
    };

    const getScopeLabel = (scope: IAvailableRelatedColumn): string => {
        const name = scope.displayName ?? labels.get('editColumns.unnamed');
        return scope.relatedEntityDisplayName ? `${name} (${scope.relatedEntityDisplayName})` : name;
    };

    return <>
        <DatasetControlUi.Header.Button
            text={labels.get('editColumns.editColumns')}
            iconName="ColumnOptions"
            onClick={() => editColumns.open()}
            disabled={provider.isLoading()}
            components={components.button} />
        {session && <DatasetControlUi.EditColumnsPanel
            title={getTitle()}
            saveText={labels.get('editColumns.save')}
            cancelText={labels.get('editColumns.cancel')}
            isSaveDisabled={session.getColumns().length === 0}
            onSave={() => editColumns.save()}
            onDismiss={() => editColumns.close()}
            commands={editColumns.getCommands(session)}
            components={components.panel}>
            <ErrorBoundary error={session.getError()} onRetry={retry} fallback={error => <ErrorMessageBar {...error} onOpenDetails={openErrorDialog} components={components.errorMessage} />}>
                {session.hasScopes() && <DatasetControlUi.EditColumnsScopeSelector
                    key={retryCount}
                    label={labels.get('editColumns.scopeSelectorLabel')}
                    defaultValue={session.getMainScope()}
                    noResultsText={labels.get('editColumns.noResults')}
                    loadingText={labels.get('editColumns.loading')}
                    getOptionLabel={getScopeLabel}
                    loadOptions={query => session.getScopes(query)}
                    onChange={scope => session.setScope(scope)}
                    components={components.scopeSelector} />}
                <DatasetControlUi.EditColumnsColumnSelector
                    key={`${scopeVersion}-${retryCount}`}
                    openMenuOnMount={scopeVersion > 0}
                    value={session.getColumns()}
                    placeholder={labels.get('editColumns.columnSelectorPlaceholder')}
                    noResultsText={labels.get('editColumns.noResults')}
                    loadingText={labels.get('editColumns.loading')}
                    noNameText={labels.get('editColumns.unnamed')}
                    getOptionTooltip={column => column.name.endsWith(DatasetConstants.CUSTOM_COLUMN_NAME_SUFFIX) ? labels.get('editColumns.customColumnTooltip') : column.name}
                    loadOptions={query => session.getAvailableColumns(query)}
                    onAdd={column => session.addColumn(column)}
                    components={components.columnSelector} />
            </ErrorBoundary>
            <DatasetControlUi.EditColumnsColumnList
                columns={session.getColumns().map(column => ({
                    column,
                    text: column.displayName ?? labels.get('editColumns.unnamed'),
                    //dnd-kit swallows the click, so the remove button acts on mouse up
                    commands: editColumns.getColumnCommands(column, session, { key: 'remove', iconProps: { iconName: 'Cancel' }, onMouseUp: () => session.removeColumn(column.name) }),
                }))}
                scrollToName={addedColumn?.name}
                onMove={(name, targetName) => session.moveColumn(name, targetName)}
                components={components.columnList} />
        </DatasetControlUi.EditColumnsPanel>}
    </>;
};
