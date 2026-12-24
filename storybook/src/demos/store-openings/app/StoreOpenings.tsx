import { BreakpointCompactProvider, createAggregationModule, createEditingModule, createFilteringModule, createRowSelectionModule, createSortingModule, DatasetControl, Grid, Panel, useDatasetControl } from '@talxis/frontend'
import type { IDatasetControlView, IDatasetControlViewsStore, IGrid } from '@talxis/frontend'
import { Operators, Type } from '@talxis/frontend/data'
import type { IRecord } from '@talxis/frontend/data'
import { PanelType } from '@fluentui/react'
import React from 'react'
import { createStoresProvider, OPEN, VIEW_COLUMNS } from './stores'
import { StoresRibbon } from './StoresRibbon'
import { StoreForm } from './StoreForm'
import { StoreMap } from './StoreMap'

//what a view draws the stores with, read through getView().data
interface IStoreViewData {
    ui: 'map'
}

const VIEWS: IDatasetControlView[] = [
    { id: 'all', name: 'All stores' },
    { id: 'notopen', name: 'Not open yet' },
    { id: 'map', name: 'On the map' },
]

const gridModules = [createRowSelectionModule({ mode: 'multiple' }), createEditingModule(), createSortingModule(), createFilteringModule(), createAggregationModule()]

//the view the user made their default, kept while the page is open
let defaultViewId = 'all'

const loadStores = async (): Promise<IDatasetControlViewsStore<IStoreViewData>> => ({
    provider: createStoresProvider(),
    getViews: async () => VIEWS.map(view => ({ ...view, default: view.id === defaultViewId })),
    getView: async (viewId, provider) => {
        switch (viewId) {
            case 'notopen':
                //the stores still to open, soonest first
                provider.setFiltering({ filterOperator: Type.And.Value, conditions: [{ attributeName: 'status', conditionOperator: Operators.DoesNotEqual.Value, value: String(OPEN) }] })
                provider.setSorting([{ name: 'openingdate', sortDirection: 0 }])
                return { columns: VIEW_COLUMNS }
            case 'map':
                return { columns: VIEW_COLUMNS, data: { ui: 'map' } }
            default:
                return { columns: VIEW_COLUMNS }
        }
    },
    setDefaultView: async viewId => {
        defaultViewId = viewId
    },
})

interface IStoresProps {
    onOpenStore: (store: IRecord) => void
}

//mounted anew by the control for every view
const Stores = (props: IStoresProps) => {
    const isMap = useDatasetControl<IStoreViewData>().getView()?.data?.ui === 'map'

    const onSetup = (grid: IGrid) => {
        //a click on a store's name opens it through this hook
        grid.hooks.openRecord.add(request => {
            //a handled request is not passed on to the provider
            request.isHandled = true
            props.onOpenStore(request.record)
        })
        //only the checkbox selects, so a click to edit does not
        grid.hooks.agGridOptions.add(({ options }) => {
            if (typeof options.rowSelection === 'object') {
                options.rowSelection.enableClickSelection = false
            }
        })
    }

    return <>
        <DatasetControl.Header>
            <DatasetControl.Header.Start>
                <DatasetControl.ViewSwitcher enableSetDefault />
            </DatasetControl.Header.Start>
            <DatasetControl.Header.End>
                <StoresRibbon />
                {/* only the grid shows the columns it changes */}
                {!isMap && <DatasetControl.EditColumns />}
                <DatasetControl.QuickFind />
            </DatasetControl.Header.End>
        </DatasetControl.Header>
        <DatasetControl.Body>
            {/* both draw the control's provider and follow its quick find */}
            {isMap
                ? <StoreMap />
                : <Grid.ClientSide
                    onSetup={onSetup}
                    enableOptionSetColors
                    modules={gridModules} />}
        </DatasetControl.Body>
    </>
}

export const StoreOpenings = () => {
    const [openedStore, setOpenedStore] = React.useState<IRecord>()

    return <BreakpointCompactProvider>
        <DatasetControl.Root onLoad={loadStores} height='520px'>
            <Stores onOpenStore={setOpenedStore} />
        </DatasetControl.Root>
        <Panel isOpen={!!openedStore} type={PanelType.extraLarge} headerText={openedStore?.getNamedReference().name} isLightDismiss onDismiss={() => setOpenedStore(undefined)}>
            {openedStore && <StoreForm key={openedStore.getRecordId()} store={openedStore} />}
        </Panel>
    </BreakpointCompactProvider>
}
