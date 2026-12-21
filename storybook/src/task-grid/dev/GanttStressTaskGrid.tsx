import React from 'react'
import { GridExampleRunner } from '../../grid/GridExampleRunner'

const GANTT_STRESS_CODE = `const fieldMapping: IFieldMapping = {
    parentId: 'parentid',
    subject: 'subject',
    stackRank: 'stackrank',
    stateCode: 'statecode',
    startDate: 'scheduledstart',
    endDate: 'scheduledend',
    percentComplete: 'percentcomplete',
}

const VIEWS: IDatasetControlView[] = [
    { id: 'all', name: 'All tasks' },
    { id: 'planning', name: 'Planning' },
    { id: 'flat', name: 'Every task on its own' },
]

//the task grid reads isFlatList from a view's data
const resolveView: Record<string, (provider: ITaskDataProvider) => IDatasetControlViewDefinition<ITaskViewData>> = {
    all: () => ({ columns: getTaskColumns('subject', 'description', 'statuscode', 'priority', 'scheduledstart', 'scheduledend', 'percentcomplete').concat(LOOKUP_MANY_VIEW_COLUMNS, CHECKLIST_COLUMN, DEPENDENCY_COLUMNS) }),
    planning: provider => {
        provider.setSorting([{ name: 'scheduledstart', sortDirection: 0 }])
        return { columns: getTaskColumns('subject', 'scheduledstart', 'scheduledend', 'estimatedeffort', 'actualeffort') }
    },
    flat: provider => {
        provider.setQuickFindColumns(['subject', 'description'])
        return { columns: getTaskColumns('subject', 'statuscode').concat(LOOKUP_MANY_VIEW_COLUMNS.filter(column => column.name === 'assignedto')), data: { isFlatList: true } }
    },
}

const GridExample = () => {
    const tasks = React.useMemo(() => createStressTasks(10000), [])
    const lookupManyValues = React.useMemo(() => new MemoryTable({ idKey: 'taskId', rows: takeLookupManyValues(tasks) }), [tasks])
    const taskTable = React.useMemo(() => new MemoryTable({ idKey: TASK_METADATA.PrimaryIdAttribute, rows: tasks }), [tasks])
    const templates = React.useMemo(() => new MemoryTable({ idKey: 'id', rows: TEMPLATES }), [])
    const modules = React.useMemo(() => [
        createRowSelectionModule({ mode: 'multiple' }),
        createTaskEditingModule(),
        createSortingModule(),
        createFilteringModule(),
    ], [])
    const datasetControlModules = React.useMemo(() => [
        createLocalStorageUserQueriesModule<ITaskViewData>({ storageKey: 'devGanttStressTasks.userViews' }),
        createMemoryProjectModule({ projects: new MemoryTable({ idKey: 'id', rows: [{ id: 'website', name: 'Website Redesign', startDate: '2025-10-01', endDate: '2026-01-31' }] }), projectId: 'website' }),
        createTaskDraggingModule(),
        createMemoryCustomColumnsModule({
            columns: new MemoryTable<ICustomColumnRow>({ idKey: 'name', rows: [{ name: 'risk', displayName: 'Risk', dataType: 'OptionSet', options: ['Low', 'Medium', 'High'] }] }),
            values: new MemoryTable<ICustomColumnValuesRow>({ idKey: 'taskId' }),
            enableCreation: true,
            enableDeletion: true,
        }),
        createMemoryLookupManyModule({ sources: LOOKUP_MANY_SOURCES, columns: LOOKUP_MANY_COLUMNS, values: lookupManyValues }),
        createMemoryTemplatesModule({ tasks: taskTable, templates }),
        createMemoryTaskChecklistModule({ items: new MemoryTable({ idKey: 'id', rows: createChecklistItems(tasks) }) }),
        createMemoryDependenciesModule({ dependencies: new MemoryTable({ idKey: 'id', rows: createDependencies(tasks) }) }),
    ], [taskTable])
    const ganttModules = React.useMemo(() => [
        createLibraryModule(),
        createMarkersModule(),
        createMemoryNonWorkingDaysModule({ nonWorkingDays: new MemoryTable({ idKey: 'id', rows: NON_WORKING_DAYS }) }),
        createBarDraggingModule(),
        createTaskDrawingModule(),
        createTaskSelectionModule(),
        createTaskTooltipModule({ statusColumnName: 'statuscode' }),
        createLinksModule(),
    ], [])

    const onLoad = async (taskRuntime: ITaskRuntime): Promise<ITaskGridLoadResult> => {
        return {
            store: new MemoryTaskStore({ taskRuntime, tasks: taskTable, metadata: TASK_METADATA, columns: TASK_COLUMNS }),
            fieldMapping,
            getViews: async () => VIEWS,
            getView: async (viewId, provider) => resolveView[viewId](provider),
        }
    }

    return <TaskGrid.DatasetControl modules={datasetControlModules} enableCreation enableEditing enableDeletion stateKey='devGanttStressTasks' height='100%' onLoad={onLoad}>
        <DatasetControl.Header>
            <DatasetControl.Header.Start>
                <DatasetControl.ViewSwitcher>
                    <DatasetControl.UserQueries.Root />
                </DatasetControl.ViewSwitcher>
                <TaskGantt.ZoomSlider />
            </DatasetControl.Header.Start>
            <DatasetControl.Header.End>
                <TaskGrid.DatasetControl.Ribbon />
                <DatasetControl.EditColumns />
                <DatasetControl.QuickFind />
                <TaskGrid.DatasetControl.Settings />
            </DatasetControl.Header.End>
        </DatasetControl.Header>
        <DatasetControl.Notifications />
        <DatasetControl.Body>
            <TaskGantt.Split stateKey='ganttSplit'>
                <TaskGrid.Root stateKey='stressTaskGrid' modules={modules} />
                <TaskGantt.Root stateKey='gantt' modules={ganttModules} />
            </TaskGantt.Split>
        </DatasetControl.Body>
        <DatasetControl.Footer>
            <DatasetControl.Footer.Start>
                <TaskGrid.DatasetControl.PageSizeSwitcher />
            </DatasetControl.Footer.Start>
        </DatasetControl.Footer>
    </TaskGrid.DatasetControl>
}
`

/** The task grid with the Gantt beside it, over 10,000 generated memory tasks. */
export const GanttStressTaskGrid = () => <GridExampleRunner seedCode={GANTT_STRESS_CODE} />
