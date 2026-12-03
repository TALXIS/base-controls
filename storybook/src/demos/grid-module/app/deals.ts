import { IDatasetControlStore } from '@talxis/base-controls'
import { IColumn, IMemoryProviderEntityMetadata, IRecord, MemoryDataProvider } from '@talxis/client-libraries'

export const WON = 4
export const LOST = 5

export const isClosed = (deal: IRecord) => [WON, LOST].includes(Number(deal.getValue('stage')))

//the docs dataset's deals, kept outside onLoad so a saved value stays
const deals = DEAL_ROWS.map(row => ({ ...row }))

const metadata: IMemoryProviderEntityMetadata = { PrimaryIdAttribute: DEAL_PRIMARY_ID, PrimaryNameAttribute: 'name', LogicalName: 'docs_deal' }

const COLUMN_NAMES = ['name', 'stage', 'value', 'closedate', 'probability', 'owner', 'nextstep']

//the provider writes into its columns and their metadata
const dealColumns: IColumn[] = COLUMN_NAMES.map((name, order) => {
    const column = [...DEAL_COLUMNS, ...DEAL_DETAIL_COLUMNS].find(candidate => candidate.name === name)!
    return { ...column, order, metadata: { ...column.metadata } }
})

export const loadDeals = async (): Promise<IDatasetControlStore> => ({ provider: new MemoryDataProvider({ dataSource: deals, metadata, columns: dealColumns }) })
