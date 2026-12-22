import { DataTypes, MemoryDataProvider } from '@talxis/frontend/data'

const STORES = [
    { id: 's1', name: 'Amsterdam Kalverstraat', sales: 3.4, manager: 'Lotte de Vries', lat: 52.3702, lng: 4.8913 },
    { id: 's2', name: 'Rotterdam Markthal', sales: 2.2, manager: 'Daan Bakker', lat: 51.9200, lng: 4.4869 },
    { id: 's3', name: 'Utrecht Hoog Catharijne', sales: 2.9, manager: 'Lotte de Vries', lat: 52.0894, lng: 5.1110 },
    { id: 's4', name: 'Antwerp Meir', sales: 2.5, manager: 'Emma Peeters', lat: 51.2181, lng: 4.4085 },
    { id: 's5', name: 'Brussels Galeries', sales: 3.1, manager: 'Emma Peeters', lat: 50.8476, lng: 4.3549 },
    { id: 's6', name: 'Ghent Veldstraat', sales: 1.6, manager: 'Lucas Maes', lat: 51.0517, lng: 3.7230 },
    { id: 's7', name: 'Cologne Schildergasse', sales: 3.8, manager: 'Lena Fischer', lat: 50.9364, lng: 6.9528 },
]

export const loadStores = async () => {
    const provider = new MemoryDataProvider({
        dataSource: STORES,
        metadata: { PrimaryIdAttribute: 'id', PrimaryNameAttribute: 'name', LogicalName: 'store' },
        columns: [
            { name: 'name', displayName: 'Store', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 180 },
            { name: 'sales', displayName: 'Sales (€m)', dataType: DataTypes.Decimal, visualSizeFactor: 90 },
            { name: 'manager', displayName: 'Manager', dataType: DataTypes.SingleLineText, visualSizeFactor: 130 },
            { name: 'lat', displayName: 'Latitude', dataType: DataTypes.Decimal, isHidden: true },
            { name: 'lng', displayName: 'Longitude', dataType: DataTypes.Decimal, isHidden: true },
        ],
    })
    provider.setSelectedRecordIds(['s1', 's4'])
    return { provider }
}
