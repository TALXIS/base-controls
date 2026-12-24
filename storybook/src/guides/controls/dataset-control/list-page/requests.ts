import { IDatasetControlView, IDatasetControlViewsStore } from '@talxis/frontend'
import { DataTypes, IColumn, IDataProvider, MemoryDataProvider, Operators, Type } from '@talxis/frontend/data'

export const WAITING = 1
export const APPROVED = 2
export const REJECTED = 3

const COLUMNS: IColumn[] = [
    { name: 'item', displayName: 'Request', dataType: DataTypes.SingleLineText, visualSizeFactor: 230 },
    { name: 'requester', displayName: 'Requested by', dataType: DataTypes.SingleLineText, visualSizeFactor: 150 },
    { name: 'amount', displayName: 'Amount', dataType: DataTypes.Currency, visualSizeFactor: 110 },
    { name: 'status', displayName: 'Status', dataType: DataTypes.OptionSet, visualSizeFactor: 120, metadata: { OptionSet: [
        { Value: WAITING, Label: 'Waiting', Color: '#c19c00' },
        { Value: APPROVED, Label: 'Approved', Color: '#107c10' },
        { Value: REJECTED, Label: 'Rejected', Color: '#d13438' },
    ] } },
    { name: 'department', displayName: 'Department', dataType: DataTypes.SingleLineText, visualSizeFactor: 130 },
    { name: 'supplier', displayName: 'Supplier', dataType: DataTypes.SingleLineText, visualSizeFactor: 130 },
]

const REQUESTS = [
    { requestid: 'r1', item: 'Laptop for a new developer', requester: 'Chloé Martin', department: 'Engineering', supplier: 'Contoso', amount: 1850, status: WAITING },
    { requestid: 'r2', item: 'Trade fair stand in Vienna', requester: 'Ben Carter', department: 'Marketing', supplier: 'Fabrikam', amount: 6400, status: WAITING },
    { requestid: 'r3', item: 'Two monitors', requester: 'David Kim', department: 'Engineering', supplier: 'Contoso', amount: 620, status: WAITING },
    { requestid: 'r4', item: 'First aid course', requester: 'Greta Lund', department: 'People', supplier: 'Northwind', amount: 450, status: APPROVED },
    { requestid: 'r5', item: 'Office chairs', requester: 'Eva Svobodová', department: 'People', supplier: 'Litware', amount: 2980, status: WAITING },
    { requestid: 'r6', item: 'Design tool licences', requester: 'Ines Costa', department: 'Marketing', supplier: 'Proseware', amount: 1140, status: WAITING },
    { requestid: 'r7', item: 'Docking stations', requester: 'Chloé Martin', department: 'Engineering', supplier: 'Contoso', amount: 760, status: WAITING },
    { requestid: 'r8', item: 'Coffee machine', requester: 'Hugo Weber', department: 'Finance', supplier: 'Tailspin Toys', amount: 890, status: REJECTED },
    { requestid: 'r9', item: 'Customer survey', requester: 'Ben Carter', department: 'Marketing', supplier: 'Fabrikam', amount: 3200, status: APPROVED },
    { requestid: 'r10', item: 'Meeting room camera', requester: 'David Kim', department: 'Engineering', supplier: 'Contoso', amount: 540, status: APPROVED },
    { requestid: 'r11', item: 'Accounting course', requester: 'Hugo Weber', department: 'Finance', supplier: 'Northwind', amount: 980, status: WAITING },
    { requestid: 'r12', item: 'Printed brochures', requester: 'Ines Costa', department: 'Marketing', supplier: 'Litware', amount: 1310, status: WAITING },
]

const createRequestsProvider = () => {
    const provider = new MemoryDataProvider({
        dataSource: REQUESTS,
        metadata: { PrimaryIdAttribute: 'requestid', PrimaryNameAttribute: 'item', LogicalName: 'request', QuickFindColumns: ['item', 'requester', 'supplier'] },
        pageSize: 6,
    })
    //what the views and Edit columns pick their columns from
    provider.hooks.availableColumns.add(columns => columns.push(...COLUMNS))
    return provider
}

const VIEWS: IDatasetControlView[] = [
    { id: 'waiting', name: 'Waiting for approval', default: true },
    { id: 'approved', name: 'Approved' },
    { id: 'all', name: 'All requests' },
]

const getView = async (viewId: string, provider: IDataProvider) => {
    if (viewId !== 'all') {
        const status = viewId === 'waiting' ? WAITING : APPROVED
        provider.setFiltering({ filterOperator: Type.And.Value, conditions: [{ attributeName: 'status', conditionOperator: Operators.Equal.Value, value: String(status) }] })
    }
    //the department is left for the user to add in Edit columns
    return { columns: COLUMNS.filter(column => column.name !== 'department').map(({ name }) => ({ name })) }
}

export const loadRequests = async (): Promise<IDatasetControlViewsStore> => ({
    provider: createRequestsProvider(),
    getViews: async () => VIEWS,
    getView,
})
