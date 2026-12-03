import { IDatasetControlStore } from '@talxis/base-controls'
import { IAttributeMetadata, IColumn, IMemoryProviderEntityMetadata, IRecord, IRecordSaveOperationResult, MemoryDataProvider } from '@talxis/client-libraries'

//the docs dataset's deals, kept outside onLoad so a saved value stays
export const deals = DEAL_ROWS.map(row => ({ ...row }))

export const metadata: IMemoryProviderEntityMetadata = { PrimaryIdAttribute: DEAL_PRIMARY_ID, PrimaryNameAttribute: 'name', LogicalName: 'docs_deal' }

//the columns the grid shows, in this order
const COLUMN_NAMES = ['name', 'owner', 'stage', 'value', 'discount', 'probability', 'closedate', 'recurring', 'nextstep', 'notes']

//what the CRM allows in each column
const RULES: { [columnName: string]: IAttributeMetadata } = {
    //every deal needs a name
    name: { RequiredLevel: 2 },
    //the CRM assigns the account manager
    owner: { IsValidForUpdate: false },
    probability: { MinValue: 0, MaxValue: 100 },
}

//a copy of each column for the provider to write into
export const dealColumns: IColumn[] = COLUMN_NAMES.map((name, order) => {
    const column = [...DEAL_COLUMNS, ...DEAL_DETAIL_COLUMNS].find(candidate => candidate.name === name)!
    return { ...column, order, metadata: { ...column.metadata, ...RULES[name] } }
})

const MAX_DISCOUNT = 20

//stands in for a slow CRM
export class DealsProvider extends MemoryDataProvider {
    public async onRecordSave(deal: IRecord): Promise<IRecordSaveOperationResult> {
        await new Promise(resolve => setTimeout(resolve, 600))
        //the CRM refuses a discount the sales director has not approved
        if (Number(deal.getValue('discount')) > MAX_DISCOUNT) {
            return { recordId: deal.getRecordId(), success: false, fields: [], errors: [{ fieldName: 'discount', message: 'A discount over 20% needs the sales director to approve it.' }] }
        }
        return super.onRecordSave(deal)
    }
}

//called on every load for the provider the grid draws
export const loadDeals = async (): Promise<IDatasetControlStore> => ({ provider: new DealsProvider({ dataSource: deals, metadata, columns: dealColumns }) })
