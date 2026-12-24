import {
    createBarDraggingModule, createLibraryModule, createLinksModule, createMemoryCustomColumnsModule, createMemoryDependenciesModule, createMemoryLookupManyModule, createMemoryMarkersModule, createMemoryNonWorkingDaysModule,
    createMemoryTaskChecklistModule, createMemoryTemplatesModule, createRowSelectionModule, createTaskDraggingModule, createTaskDrawingModule, createTaskEditingModule, createTaskSelectionModule, createTaskTooltipModule,
    DatasetControl, MemoryTable, MemoryTaskStore, TaskGantt, TaskGrid, useCompact,
} from '@talxis/frontend'
import type { ICustomColumnRow, ICustomColumnValuesRow, IGantt, IMemoryMarker, IMemoryTemplate, ITaskGridLoadResult, ITaskRuntime } from '@talxis/frontend'
import type { IRecord } from '@talxis/frontend/data'
import dayjs from 'dayjs'
import React from 'react'
import { CHECKLIST_ITEMS, DEPENDENCIES, HOLIDAYS, LOOKUP_MANY_COLUMNS, LOOKUP_MANY_SOURCES, LOOKUP_MANY_VALUES, PLAN_FIELD_MAPPING, PLAN_METADATA, PLAN_VIEW_COLUMNS, PLANS, STANDARD_OPENING, TASK_COLUMNS } from './plans'

//the templates and custom columns every store's plan shares
const templates = new MemoryTable<IMemoryTemplate>({ idKey: 'id', rows: [STANDARD_OPENING] })
const PLAN_COLUMNS = new MemoryTable<ICustomColumnRow>({ idKey: 'name', rows: [{ name: 'budget', displayName: 'Budget', dataType: 'Currency', precision: 0 }, { name: 'supplier', displayName: 'Supplier', dataType: 'SingleLine.Text' }] })
const PLAN_COLUMN_VALUES = new MemoryTable<ICustomColumnValuesRow>({ idKey: 'taskId' })

interface IOpeningPlanProps {
    store: IRecord
    /** The opening date as the form holds it, saved or not. */
    openingDate: Date | null
}

const toMarkers = (openingDay: string): IMemoryMarker[] => openingDay ? [{ id: 'opening', text: 'Opening', date: openingDay, color: '#107c10' }] : []

//the store's own TaskGrid.DatasetControl, with a Gantt beside its task grid
export const OpeningPlan = (props: IOpeningPlanProps) => {
    const isCompact = useCompact()
    const tasks = PLANS[props.store.getRecordId()]
    const openingDay = props.openingDate ? dayjs(props.openingDate).format('YYYY-MM-DD') : ''
    const [gantt, setGantt] = React.useState<IGantt>()
    const [markers] = React.useState(() => new MemoryTable<IMemoryMarker>({ idKey: 'id', rows: toMarkers(openingDay) }))

    //the Opening marker moves as soon as the date in the form changes
    React.useEffect(() => {
        markers.delete(markers.getRows().map(marker => marker.id))
        markers.insert(toMarkers(openingDay))
        gantt?.modules.find('markers')?.reload()
    }, [gantt, openingDay])

    const loadPlan = (taskRuntime: ITaskRuntime): ITaskGridLoadResult => ({
        store: new MemoryTaskStore({ taskRuntime, tasks, metadata: PLAN_METADATA, columns: TASK_COLUMNS }),
        fieldMapping: PLAN_FIELD_MAPPING,
        getViews: async () => [{ id: 'plan', name: 'Opening plan' }],
        getView: async () => ({ columns: PLAN_VIEW_COLUMNS }),
    })

    const planModules = [
        createTaskDraggingModule(),
        createMemoryLookupManyModule({ sources: LOOKUP_MANY_SOURCES, columns: LOOKUP_MANY_COLUMNS, values: LOOKUP_MANY_VALUES }),
        createMemoryTaskChecklistModule({ items: CHECKLIST_ITEMS }),
        //the Gantt's links draw these
        createMemoryDependenciesModule({ dependencies: DEPENDENCIES }),
        //From template creates its tasks in the store's own table
        createMemoryTemplatesModule({ tasks, templates }),
        //Budget and Supplier in Edit columns
        createMemoryCustomColumnsModule({
            columns: PLAN_COLUMNS,
            values: PLAN_COLUMN_VALUES,
            enableCreation: true,
            enableDeletion: true,
        }),
    ]

    const ganttModules = [
        createLibraryModule(),
        //today is marked as well
        createMemoryMarkersModule({ markers }),
        //weekends are shaded as well
        createMemoryNonWorkingDaysModule({ nonWorkingDays: HOLIDAYS }),
        //a dropped bar saves its dates through the task editing module
        createBarDraggingModule(),
        //a drag along the row of a task without dates draws them
        createTaskDrawingModule(),
        createTaskSelectionModule(),
        createTaskTooltipModule(),
        createLinksModule(),
    ]

    return <TaskGrid.DatasetControl modules={planModules} enableCreation enableEditing enableDeletion onLoad={loadPlan} height='500px'>
        <DatasetControl.Header>
            <DatasetControl.Header.Start>
                <TaskGantt.ZoomSlider />
            </DatasetControl.Header.Start>
            <DatasetControl.Header.End>
                {/* New, From template, Edit, Delete, Zoom to fit and Go to today */}
                <TaskGrid.DatasetControl.Ribbon />
                <DatasetControl.EditColumns />
            </DatasetControl.Header.End>
        </DatasetControl.Header>
        <DatasetControl.Body>
            <TaskGantt.Split defaultGanttSize={isCompact ? 0 : 62}>
                <TaskGrid.Root defaultExpandedLevel={0} modules={[createRowSelectionModule({ mode: 'multiple' }), createTaskEditingModule()]} />
                <TaskGantt.Root modules={ganttModules} onSetup={setGantt} />
            </TaskGantt.Split>
        </DatasetControl.Body>
    </TaskGrid.DatasetControl>
}
