import { DataTypes, IColumn, MemoryDataProvider } from '@talxis/frontend/data'

const COLUMNS: IColumn[] = [
    { name: 'name', displayName: 'Supplier', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 160 },
    { name: 'status', displayName: 'Status', dataType: DataTypes.OptionSet, visualSizeFactor: 120, metadata: { OptionSet: [
        { Value: 1, Label: 'Active', Color: '#107c10' },
        { Value: 2, Label: 'On hold', Color: '#c19c00' },
        { Value: 3, Label: 'Ended', Color: '#d13438' },
    ] } },
    { name: 'contact', displayName: 'Contact', dataType: DataTypes.SingleLineText, visualSizeFactor: 150 },
    { name: 'phone', displayName: 'Phone', dataType: DataTypes.SingleLinePhone, visualSizeFactor: 160 },
    { name: 'city', displayName: 'City', dataType: DataTypes.SingleLineText, visualSizeFactor: 120 },
    //on the form only
    { name: 'note', displayName: 'Note', dataType: DataTypes.Multiple, isHidden: true },
]

const SUPPLIERS = [
    { supplierid: 's1', name: 'Contoso', status: 1, contact: 'Anna Novak', phone: '+420 224 555 010', city: 'Prague', note: 'Laptops and screens. Delivers in two days.' },
    { supplierid: 's2', name: 'Fabrikam', status: 1, contact: 'Hugo Weber', phone: '+43 1 555 0142', city: 'Vienna', note: 'Fair stands. Book three months ahead.' },
    { supplierid: 's3', name: 'Northwind', status: 2, contact: 'Lena Fischer', phone: '+49 30 555 0177', city: 'Berlin', note: 'On hold until the new price list is agreed.' },
    { supplierid: 's4', name: 'Litware', status: 1, contact: 'Jonas Becker', phone: '+49 40 555 0163', city: 'Hamburg', note: null },
    { supplierid: 's5', name: 'Tailspin Toys', status: 3, contact: 'Eva Svobodová', phone: '+420 543 555 020', city: 'Brno', note: 'Closed its warehouse in Brno.' },
]

export const loadSuppliers = async () => ({
    provider: new MemoryDataProvider({
        dataSource: SUPPLIERS,
        columns: COLUMNS,
        metadata: { PrimaryIdAttribute: 'supplierid', PrimaryNameAttribute: 'name', LogicalName: 'supplier' },
    }),
})
