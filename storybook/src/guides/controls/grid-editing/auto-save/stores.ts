import { DataTypes, IColumn, IRecord, IRecordSaveOperationResult, MemoryDataProvider } from '@talxis/frontend/data'

const STORE_COLUMNS: IColumn[] = [
    { name: 'name', displayName: 'Store', dataType: DataTypes.SingleLineText, visualSizeFactor: 170 },
    { name: 'sunday', displayName: 'On Sunday', dataType: DataTypes.TwoOptions, visualSizeFactor: 130, metadata: { OptionSet: [
        { Value: 0, Label: 'Closed', Color: '#8a8886' },
        { Value: 1, Label: 'Open', Color: '#107c10' },
    ] } },
    { name: 'delivery', displayName: 'Delivery', dataType: DataTypes.TwoOptions, visualSizeFactor: 120, metadata: { OptionSet: [
        { Value: 0, Label: 'No', Color: '#8a8886' },
        { Value: 1, Label: 'Yes', Color: '#107c10' },
    ] } },
    { name: 'seats', displayName: 'Seats', dataType: DataTypes.WholeNone, visualSizeFactor: 110 },
    { name: 'city', displayName: 'City', dataType: DataTypes.SingleLineText, visualSizeFactor: 120 },
    { name: 'manager', displayName: 'Manager', dataType: DataTypes.SingleLineText, visualSizeFactor: 150 },
]

const STORES = [
    { storeid: 'st1', name: 'Old Town Roastery', city: 'Prague', manager: 'Anna Novak', seats: 42, sunday: true, delivery: true },
    { storeid: 'st2', name: 'Riverside Kiosk', city: 'Vienna', manager: 'Hugo Weber', seats: 8, sunday: false, delivery: false },
    { storeid: 'st3', name: 'Central Station', city: 'Berlin', manager: 'Lena Fischer', seats: 30, sunday: true, delivery: true },
    { storeid: 'st4', name: 'Harbour Front', city: 'Hamburg', manager: 'Jonas Becker', seats: 55, sunday: true, delivery: false },
    { storeid: 'st5', name: 'University Corner', city: 'Brno', manager: 'Eva Svobodová', seats: 24, sunday: false, delivery: true },
    { storeid: 'st6', name: 'Airport Gate B', city: 'Munich', manager: 'Paul Wagner', seats: 16, sunday: true, delivery: false },
]

//stands in for your API, which takes a moment to save
class StoresProvider extends MemoryDataProvider {
    public async onRecordSave(record: IRecord): Promise<IRecordSaveOperationResult> {
        await new Promise(resolve => setTimeout(resolve, 900))
        return super.onRecordSave(record)
    }
}

export const createStoresProvider = () => new StoresProvider({
    dataSource: STORES,
    metadata: { PrimaryIdAttribute: 'storeid', PrimaryNameAttribute: 'name', LogicalName: 'store' },
    columns: STORE_COLUMNS,
})
