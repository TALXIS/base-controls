import { DataTypes, IColumn, IRawRecord, IRecordDeleteOperationResult, MemoryDataProvider } from '@talxis/base-controls/data'

export const PRIMARY_ID = 'mem_checklistitemid'
export const NAME_COL = 'name'
export const STACK_RANK_COL = 'stackrank'
export const COMPLETED_COL = 'completed'

export const COLUMNS: IColumn[] = [
    {
        name: NAME_COL,
        dataType: DataTypes.SingleLineText,
        displayName: 'Item',
        visualSizeFactor: 320,
        metadata: {
            RequiredLevel: 1,
        },
    },
    {
        name: COMPLETED_COL,
        dataType: DataTypes.TwoOptions,
        displayName: 'Completed',
        visualSizeFactor: 140,
        metadata: {
            OptionSet: [
                { Value: 1, Label: 'Yes', Color: '' },
                { Value: 0, Label: 'No', Color: '' },
            ],
        },
    },
    {
        name: STACK_RANK_COL,
        dataType: DataTypes.SingleLineText,
        displayName: 'Rank',
        visualSizeFactor: 90,
    },
]

//ranks are lexorank-style strings, the same shape the task grid orders on
//deliberately out of rank order in the source, so the mapping's sort is visibly doing something
export const DATA_SOURCE: IRawRecord[] = [
    { [PRIMARY_ID]: 'item-4', [NAME_COL]: 'Wire the ribbon commands', [COMPLETED_COL]: false, [STACK_RANK_COL]: '0|400000:' },
    { [PRIMARY_ID]: 'item-1', [NAME_COL]: 'Pick a data provider', [COMPLETED_COL]: true, [STACK_RANK_COL]: '0|100000:' },
    { [PRIMARY_ID]: 'item-5', [NAME_COL]: 'Ship it', [COMPLETED_COL]: false, [STACK_RANK_COL]: '0|500000:' },
    { [PRIMARY_ID]: 'item-2', [NAME_COL]: 'Map name, stack rank and completed', [COMPLETED_COL]: true, [STACK_RANK_COL]: '0|200000:' },
    { [PRIMARY_ID]: 'item-3', [NAME_COL]: 'Render the CheckList', [COMPLETED_COL]: false, [STACK_RANK_COL]: '0|300000:' },
]


/** Reports deletes, which reach the provider and fire no event. */
export class ScratchCheckListProvider extends MemoryDataProvider {
    public onDeleted?: (recordIds: string[]) => void

    public async onRecordsDelete(recordIds: string[]): Promise<{ success: boolean, results: IRecordDeleteOperationResult[] }> {
        this.onDeleted?.(recordIds)
        return super.onRecordsDelete(recordIds)
    }
}

export const createScratchCheckListProvider = () => new ScratchCheckListProvider({
    dataSource: DATA_SOURCE.map(row => ({ ...row })),
    metadata: { PrimaryIdAttribute: PRIMARY_ID, PrimaryNameAttribute: NAME_COL },
    columns: COLUMNS,
})
