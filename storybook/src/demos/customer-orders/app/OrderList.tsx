import { createAggregationModule, createFilteringModule, createSortingModule, DatasetControl, Grid } from '@talxis/frontend'
import type { IDatasetControlViewsStore, IGrid } from '@talxis/frontend'
import { MemoryDataProvider, Operators, Type } from '@talxis/frontend/data'
import { ORDER_COLUMNS, ORDER_METADATA, ordersApi, SHIPPED } from './orders'

const loadOrders = async (): Promise<IDatasetControlViewsStore> => ({
    provider: new MemoryDataProvider({ dataSource: ordersApi.getAll(), columns: ORDER_COLUMNS, metadata: ORDER_METADATA }),
    getViews: async () => [{ id: 'open', name: 'Orders to deliver' }, { id: 'all', name: 'All orders' }],
    getView: async (viewId, provider) => {
        if (viewId === 'open') {
            provider.setFiltering({ filterOperator: Type.And.Value, conditions: [{ attributeName: 'status', conditionOperator: Operators.DoesNotEqual.Value, value: String(SHIPPED) }] })
            provider.setSorting([{ name: 'deliverydate', sortDirection: 0 }])
        }
        return { columns: ORDER_COLUMNS }
    },
})

const gridModules = [createSortingModule(), createFilteringModule(), createAggregationModule()]

interface IOrderListProps {
    /** Called without an id for a new order. */
    onOpen: (orderId?: string) => void
}

export const OrderList = (props: IOrderListProps) => {
    const onSetup = (grid: IGrid) => {
        grid.hooks.openRecord.add(request => {
            request.isHandled = true
            props.onOpen(request.record.getRecordId())
        })
    }

    //the state key keeps the view, search and sorting while an order is open
    return <DatasetControl.Root onLoad={loadOrders} stateKey='orders' height='520px'>
        <DatasetControl.Header>
            <DatasetControl.Header.Start>
                <DatasetControl.ViewSwitcher />
            </DatasetControl.Header.Start>
            <DatasetControl.Header.End>
                <DatasetControl.Ribbon onLoad={() => [{ id: 'new', label: 'New order', icon: { name: 'Add' }, onExecute: () => props.onOpen() }]} />
                <DatasetControl.QuickFind />
            </DatasetControl.Header.End>
        </DatasetControl.Header>
        <DatasetControl.Notifications />
        <DatasetControl.Body>
            <Grid.ClientSide enableOptionSetColors modules={gridModules} onSetup={onSetup} />
        </DatasetControl.Body>
    </DatasetControl.Root>
}
