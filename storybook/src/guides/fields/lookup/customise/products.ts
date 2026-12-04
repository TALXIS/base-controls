export interface IRecordReference {
    entityType: string
    id: string
    name?: string
}

export interface IProduct {
    id: string
    name: string
    sku: string
    price: string
    icon: string
}

export const PRODUCTS: IProduct[] = [
    { id: 'pr-01', name: 'Desk lamp', sku: 'LMP-200', price: '$49', icon: 'Lightbulb' },
    { id: 'pr-02', name: 'Wireless headset', sku: 'HDS-410', price: '$129', icon: 'Headset' },
    { id: 'pr-03', name: 'Laser printer', sku: 'PRN-880', price: '$349', icon: 'Print' },
    { id: 'pr-04', name: 'Webcam HD', sku: 'CAM-120', price: '$89', icon: 'Camera' },
    { id: 'pr-05', name: '27" monitor', sku: 'MON-270', price: '$299', icon: 'TVMonitor' },
]

//outside Dataverse the lookup reads its tables' names from Xrm
export const describeTables = () => {
    Object.assign(window.Xrm.Utility, {
        getEntityMetadata: async () => ({ LogicalName: 'product', DisplayName: 'Product', PrimaryIdAttribute: 'productid', PrimaryNameAttribute: 'name' }),
    })
}

export const searchProducts = async (entityNames: string[], query: string) => PRODUCTS
    .filter(product => product.name.toLowerCase().includes(query.toLowerCase()))
    .map(product => ({ entityType: 'product', id: product.id, name: product.name }))
