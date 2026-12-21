import { Grid, App, DatasetControl } from '@talxis/base-controls'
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
    <DatasetControl.Root onLoad={loadDeals} height='240px'>
        <DatasetControl.Body>
            <Grid.ClientSide enableOptionSetColors />
        </DatasetControl.Body>
    </DatasetControl.Root>
</App>
