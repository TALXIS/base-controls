import { IDatasetControlStore } from '@talxis/base-controls'
import { DataTypes, IColumn, IRecord, MemoryDataProvider } from '@talxis/base-controls/data'

const COLUMNS: IColumn[] = [
    { name: 'store', displayName: 'Store', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 190 },
    { name: 'manager', displayName: 'Manager', dataType: DataTypes.SingleLineText, visualSizeFactor: 150 },
    { name: 'sales', displayName: 'Sales this month', dataType: DataTypes.Currency, visualSizeFactor: 140 },
    { name: 'target', displayName: 'Target', dataType: DataTypes.Currency, visualSizeFactor: 120 },
]

const STORES = [
    { id: 'st1', store: 'Brno Vaňkovka', manager: 'Petra Dvořák', sales: 128400, target: 110000 },
    { id: 'st2', store: 'Graz Annenstraße', manager: 'Felix Huber', sales: 86200, target: 95000 },
    { id: 'st3', store: 'Ljubljana Center', manager: 'Nina Kos', sales: 102700, target: 90000 },
    { id: 'st4', store: 'Poznań Stary Rynek', manager: 'Marek Zając', sales: 74300, target: 85000 },
    { id: 'st5', store: 'Salzburg Altstadt', manager: 'Lena Gruber', sales: 117900, target: 100000 },
]

export const isOverTarget = (store: IRecord) => Number(store.getValue('sales')) > Number(store.getValue('target'))

export const loadStores = async (): Promise<IDatasetControlStore> => ({
    provider: new MemoryDataProvider({
        dataSource: STORES,
        columns: COLUMNS,
        metadata: { PrimaryIdAttribute: 'id', PrimaryNameAttribute: 'store', LogicalName: 'store' },
    }),
})
