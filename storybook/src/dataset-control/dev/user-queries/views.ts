import type { IGridExampleFile } from '../../../grid/GridLivePreview'

export const VIEWS_FILE: IGridExampleFile = {
    name: 'views.ts',
    code: `/** How a view draws the deals. */
export type DealLayout = 'grid' | 'gallery' | 'board' | 'timeline' | 'leaderboard'

/** What a user view keeps beside its columns. */
export interface IDealViewData {
    sorting?: ComponentFramework.PropertyHelper.DataSetApi.SortStatus[]
    filtering?: ComponentFramework.PropertyHelper.DataSetApi.FilterExpression | null
    searchQuery?: string
    /** A grid when not given. */
    layout?: DealLayout
}

declare module '@talxis/base-controls' {
    interface IUserQuerySavedValueMap {
        sorting: ComponentFramework.PropertyHelper.DataSetApi.SortStatus[]
        filtering: ComponentFramework.PropertyHelper.DataSetApi.FilterExpression | null
        searchQuery: string
        layout: DealLayout
    }
}

export const where = (attributeName: string, operator: IOperator, value: string) => ({ filterOperator: 0, conditions: [{ attributeName, conditionOperator: operator.Value, value }] })

//the deal name is what quick find searches
const DEALS = DEAL_COLUMNS.map(column => ({ ...column, isPrimary: column.name === 'name' }))
const getDealColumn = (name: string) => DEALS.find(column => column.name === name)!

//the deal columns a view shows, in the order it shows them
const columns = (...names: string[]) => names.map((name, order) => ({ ...getDealColumn(name), order }))
//what a view filters by without showing it
const hidden = (...names: string[]) => names.map(name => ({ ...getDealColumn(name), isHidden: true }))

const WON = '4'

const byValue = (provider: IDataProvider) => provider.setSorting([{ name: 'value', sortDirection: 1 }])

const SYSTEM_VIEWS: IDatasetControlView[] = [
    { id: 'all', name: 'All deals' },
    { id: 'won', name: 'Won deals' },
    { id: 'likely', name: 'Likely to close' },
    { id: 'pipeline', name: 'Board: Pipeline' },
    { id: 'biggest', name: 'Gallery: Biggest deals' },
    { id: 'closing', name: 'Timeline: Closing dates' },
    { id: 'owners', name: 'Leaderboard: Account managers' },
]

const resolveView: Record<string, (provider: IDataProvider) => IDatasetControlViewDefinition<IDealViewData>> = {
    all: () => ({ columns: columns('name', 'owner', 'stage', 'value', 'probability', 'closedate') }),
    won: provider => {
        provider.setFiltering(where('stage', Operators.Equal, WON))
        return { columns: [...columns('name', 'owner', 'value', 'closedate'), ...hidden('stage')] }
    },
    likely: provider => {
        provider.setFiltering(where('probability', Operators.GreaterThanOrEqual, '70'))
        return { columns: columns('name', 'owner', 'probability') }
    },
    pipeline: provider => {
        byValue(provider)
        return { columns: columns('name', 'owner', 'stage', 'value'), data: { layout: 'board' } }
    },
    biggest: provider => {
        byValue(provider)
        return { columns: columns('name', 'value', 'stage'), data: { layout: 'gallery' } }
    },
    closing: provider => {
        provider.setFiltering(where('stage', Operators.LessThan, WON))
        return { columns: [...columns('name', 'owner', 'closedate'), ...hidden('stage')], data: { layout: 'timeline' } }
    },
    owners: () => ({ columns: columns('name', 'owner', 'value'), data: { layout: 'leaderboard' } }),
}

const DEFAULT_VIEW_KEY = 'scratch.userQueries.defaultView'

/** The items, followed by numbered copies of them, so the lists are long enough to scroll. */
export const withCopies = <T extends { id: string, name: string }>(items: T[], rounds: number): T[] => [
    ...items,
    ...Array.from({ length: rounds }, (_, round) => items.map(item => ({ ...item, id: \`\${item.id}-\${round + 2}\`, name: \`\${item.name} \${round + 2}\` }))).flat(),
]

/** Saves what the deals show beside their columns with every user view and puts it back as it opens. */
export const createDealViewDataModule = (): IDatasetControlModule => ({
    name: 'dealViewData',
    onLoad: datasetControl => {
        const provider = () => datasetControl.provider
        datasetControl.modules.observe('userQueries', userQueries => {
            const unsaveWithViews = [
                userQueries.saveWithView('sorting', () => provider().getSorting(), (sorting, provider) => provider.setSorting(sorting)),
                userQueries.saveWithView('filtering', () => provider().getFiltering(), (filtering, provider) => provider.setFiltering(filtering)),
                userQueries.saveWithView('searchQuery', () => provider().getSearchQuery() || undefined, (searchQuery, provider) => provider.setSearchQuery(searchQuery)),
                userQueries.saveWithView('layout', () => datasetControl.getView()?.data?.layout),
            ]
            return () => unsaveWithViews.forEach(unsaveWithView => unsaveWithView())
        })
        return {}
    },
})

/** The deals and the system views; the control opens a view on the provider. */
export const loadDeals = async (): Promise<IDatasetControlViewsStore<IDealViewData>> => {
    await new Promise(resolve => setTimeout(resolve, 600))
    const provider = new MemoryDataProvider({
        dataSource: DEAL_ROWS.map(row => ({ ...row })),
        metadata: { PrimaryIdAttribute: DEAL_PRIMARY_ID, PrimaryNameAttribute: 'name', LogicalName: 'docs_deal', EntitySetName: 'docs_deals' },
    })
    //offers every deal column to Edit columns and user views
    provider.hooks.availableColumns.add(columns => columns.push(...DEALS))
    return {
        provider,
        getViews: async () => {
            const defaultViewId = localStorage.getItem(DEFAULT_VIEW_KEY)
            return withCopies(SYSTEM_VIEWS, 4).map(view => ({ ...view, default: view.id === defaultViewId }))
        },
        getView: async (viewId, provider) => resolveView[viewId.replace(/-\\d+$/, '')](provider),
        setDefaultView: async viewId => localStorage.setItem(DEFAULT_VIEW_KEY, viewId),
    }
}
`,
}
