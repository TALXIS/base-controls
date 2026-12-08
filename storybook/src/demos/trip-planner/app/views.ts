import { IDatasetControlView, IDatasetControlViewDefinition, IDatasetControlViewsStore } from '@talxis/base-controls'
import { IDataProvider, Operators, Type } from '@talxis/base-controls/data'
import { COLUMNS, createCitiesProvider, VISITED, WISHLIST } from './data'

const getColumn = (name: string) => COLUMNS.find(column => column.name === name)!
//loaded for the pins and the postcard, never shown
const READ_BY_THE_MAP = ['lat', 'lng', 'status', 'region', 'population', 'euSince'].map(name => ({ ...getColumn(name), isHidden: true }))
const columns = [getColumn('name'), getColumn('country'), ...READ_BY_THE_MAP]

const filterByStatus = (provider: IDataProvider, status: number) => {
    provider.setFiltering({ filterOperator: Type.And.Value, conditions: [{ attributeName: 'status', conditionOperator: Operators.Equal.Value, value: String(status) }] })
    return { columns }
}

const VIEWS: IDatasetControlView[] = [
    { id: 'all', name: 'All capitals' },
    { id: 'wishlist', name: 'Wishlist' },
    { id: 'visited', name: 'Visited' },
]

const resolveView: Record<string, (provider: IDataProvider) => IDatasetControlViewDefinition> = {
    all: () => ({ columns }),
    wishlist: provider => filterByStatus(provider, WISHLIST),
    visited: provider => filterByStatus(provider, VISITED),
}

export const loadTrip = async (): Promise<IDatasetControlViewsStore> => {
    const provider = createCitiesProvider()
    //a second per load, like a server, so the placeholder and the cover show
    const getDataAsync = provider.getDataAsync.bind(provider)
    provider.getDataAsync = async (...args: Parameters<typeof getDataAsync>) => {
        await new Promise(resolve => setTimeout(resolve, 1000))
        return getDataAsync(...args)
    }
    return {
        provider,
        getViews: async () => VIEWS,
        getView: async (viewId, provider) => resolveView[viewId](provider),
    }
}
