import { DataProvider, DataTypes, IColumn, IRecord } from '@talxis/frontend/data'
import { request } from './api'

const COLUMNS: IColumn[] = [
    { name: 'number', displayName: 'Order', dataType: DataTypes.SingleLineText, visualSizeFactor: 100, metadata: { IsValidForUpdate: false } },
    { name: 'customer', displayName: 'Customer', dataType: DataTypes.SingleLineText, visualSizeFactor: 150, metadata: { IsValidForUpdate: false } },
    { name: 'amount', displayName: 'Amount', dataType: DataTypes.Currency, visualSizeFactor: 110 },
    { name: 'status', displayName: 'Status', dataType: DataTypes.OptionSet, visualSizeFactor: 110, metadata: { OptionSet: [
        { Value: 1, Label: 'Open', Color: '#0078d4' },
        { Value: 2, Label: 'Shipped', Color: '#c19c00' },
        { Value: 3, Label: 'Paid', Color: '#107c10' },
    ] } },
]

export class OrdersProvider extends DataProvider {
    constructor() {
        super({})
        this.setMetadata({ PrimaryIdAttribute: 'orderid', PrimaryNameAttribute: 'number', LogicalName: 'salesorder' })
        this.setColumns(COLUMNS)
        this.getPaging().setPageSize(8)
    }

    //every page, sort and search ends up here
    public async getDataAsync(pageNumber: number, pageSize: number) {
        const query = new URLSearchParams({ page: String(pageNumber), size: String(pageSize) })
        const [sort] = this.getSorting()
        if (sort) {
            query.set('sort', `${sort.sortDirection === 1 ? '-' : ''}${sort.name}`)
        }
        if (this.getSearchQuery()) {
            query.set('search', this.getSearchQuery())
        }
        const { orders, total } = await request('GET', `/orders?${query}`)
        return { data: orders, totalRecordCount: total, hasNextPage: pageNumber * pageSize < total }
    }

    //only what the user changed goes to the server
    public async onRecordSave(record: IRecord) {
        const row = record.toRawData()
        const fields = record.getFields().filter(field => field.isDirty()).map(field => field.getColumn().name)
        await request('PATCH', `/orders/${record.getRecordId()}`, Object.fromEntries(fields.map(name => [name, row[name]])))
        return { recordId: record.getRecordId(), success: true, fields }
    }

    public async onRecordsDelete(recordIds: string[]) {
        await Promise.all(recordIds.map(recordId => request('DELETE', `/orders/${recordId}`)))
        return { success: true, results: recordIds.map(recordId => ({ recordId, success: true })) }
    }

    public onGetQuickFindColumns() { return this.getColumns().filter(column => ['number', 'customer'].includes(column.name)) }
    public onIsRecordActive() { return true }

    //what this list does not use
    public getDataSync(): never { throw new Error('Load this provider with refresh().') }
    public async onPreload() { }
    public onRecordCreate() { }
    public onRecordRawDataUpdate() { }
    public onOpenDatasetItem() { }
    public async onBulkEdit() { return false }
    public async onGetAvailableColumns() { return [] }
    public async onGetAvailableRelatedColumns() { return [] }
}
