import { App, ClientSideGrid, DatasetControl } from '@talxis/base-controls'
import { MemoryDataProvider } from '@talxis/base-controls/data'
import { DEAL_COLUMNS, DEALS } from './deals'

const loadDeals = async () => ({
    provider: new MemoryDataProvider({
        dataSource: DEALS,
        metadata: { PrimaryIdAttribute: 'dealid', PrimaryNameAttribute: 'name', LogicalName: 'deal' },
        columns: DEAL_COLUMNS,
    }),
})

export const DealsApp = () => <App>
    <DatasetControl onLoad={loadDeals} height='240px'>
        <DatasetControl.Body>
            <ClientSideGrid enableOptionSetColors />
        </DatasetControl.Body>
    </DatasetControl>
</App>
