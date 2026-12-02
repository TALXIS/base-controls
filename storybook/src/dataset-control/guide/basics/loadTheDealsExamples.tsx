import React from 'react'
import { GridExampleRunner } from '../../../grid/GridExampleRunner'
import { DEAL_LIST_TABS } from '../dealListFiles'

const LOAD_THE_DEALS_CODE = `import { ClientSideGrid, DatasetControl, IDatasetControlView, IDatasetControlViewDefinition, IDatasetControlViewsStore } from '@talxis/base-controls'
import { IDataProvider, IMemoryProviderEntityMetadata, MemoryDataProvider, Operators, Type } from '@talxis/client-libraries'

//the docs dataset's deals, kept outside onLoad
const deals = DEAL_ROWS.map(row => ({ ...row }))

const metadata: IMemoryProviderEntityMetadata = { PrimaryIdAttribute: DEAL_PRIMARY_ID, PrimaryNameAttribute: 'name', LogicalName: 'docs_deal', QuickFindColumns: ['name'] }

//a view's columns by name, in the order it shows them
const columns = (...names: string[]) => names.map((name, order) => ({ name, order }))

const DEAL_VIEWS: IDatasetControlView[] = [
    //new: the user's own deals, first in the list
    { id: 'my', name: 'My deals' },
    { id: 'all', name: 'All deals' },
    { id: 'won', name: 'Won deals' },
    { id: 'biggest', name: 'Biggest deals', group: { id: 'reports', name: 'Reports' } },
]

//new: the views of the signed-in user
const createDealViews = (user: string): Record<string, (provider: IDataProvider) => IDatasetControlViewDefinition> => ({
    my: provider => {
        provider.setFiltering({ filterOperator: Type.And.Value, conditions: [{ attributeName: 'owner', conditionOperator: Operators.Equal.Value, value: user }] })
        return { columns: [...columns('name', 'stage', 'value', 'closedate'), { name: 'owner', isHidden: true }] }
    },
    all: () => ({ columns: columns('name', 'owner', 'stage', 'value', 'probability', 'closedate') }),
    won: provider => {
        provider.setFiltering({ filterOperator: Type.And.Value, conditions: [{ attributeName: 'stage', conditionOperator: Operators.Equal.Value, value: '4' }] })
        return { columns: [...columns('name', 'owner', 'value', 'closedate'), { name: 'stage', isHidden: true }] }
    },
    biggest: provider => {
        //sortDirection 1 is descending
        provider.setSorting([{ name: 'value', sortDirection: 1 }])
        return { columns: columns('name', 'value', 'stage') }
    },
})

//new: stands in for asking the server who is signed in
const loadSignedInUser = async () => {
    await new Promise(resolve => setTimeout(resolve, 600))
    return 'Anna Novak'
}

//called on every load for the provider the parts work on
const loadDeals = async (): Promise<IDatasetControlViewsStore> => {
    //new: what the views need comes first
    const user = await loadSignedInUser()
    const provider = new MemoryDataProvider({ dataSource: deals, metadata })
    //offers every deal column to the views
    provider.hooks.availableColumns.add(columns => columns.push(...DEAL_COLUMNS))
    //new: the views are built for the signed-in user
    const resolveView = createDealViews(user)
    return {
        provider,
        getViews: async () => DEAL_VIEWS,
        getView: async (viewId, provider) => resolveView[viewId](provider),
    }
}

const GridExample = () => <DatasetControl onLoad={loadDeals} height='480px'>
    <DatasetControl.Header>
        <DatasetControl.Header.Start>
            <DatasetControl.ViewSwitcher />
        </DatasetControl.Header.Start>
    </DatasetControl.Header>
    <DatasetControl.Body>
        <ClientSideGrid />
    </DatasetControl.Body>
</DatasetControl>
`

export const LoadTheDealsExample = () => <GridExampleRunner seedCode={LOAD_THE_DEALS_CODE} tabs={DEAL_LIST_TABS} />
