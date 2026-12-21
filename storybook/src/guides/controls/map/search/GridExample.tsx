import React from 'react'
import { Map, DatasetControl, IDatasetControlView, IDatasetControlViewDefinition, IDatasetControlViewsStore } from '@talxis/base-controls'
import { IDataProvider, Operators, Type } from '@talxis/base-controls/data'
import { createOfficesProvider, REGIONS } from './offices'
import { OfficeCount } from './OfficeCount'

const FIELD_MAPPING = { latitude: 'lat', longitude: 'lng' }

const VIEWS: IDatasetControlView[] = [
    { id: 'all', name: 'All offices', default: true },
    ...REGIONS.map(region => ({ id: String(region.Value), name: `${region.Label} region` })),
]

const COLUMNS = [{ name: 'name' }, { name: 'city' }, { name: 'region' }, { name: 'staff' }, { name: 'lat', isHidden: true }, { name: 'lng', isHidden: true }]

const getView = async (viewId: string, provider: IDataProvider): Promise<IDatasetControlViewDefinition> => {
    if (viewId !== 'all') {
        provider.setFiltering({ filterOperator: Type.And.Value, conditions: [{ attributeName: 'region', conditionOperator: Operators.Equal.Value, value: viewId }] })
    }
    return { columns: COLUMNS }
}

const loadOffices = async (): Promise<IDatasetControlViewsStore> => ({
    provider: createOfficesProvider(),
    getViews: async () => VIEWS,
    getView,
})

const GridExample = () => <DatasetControl.Root onLoad={loadOffices} height='520px'>
    <DatasetControl.Header>
        <DatasetControl.Header.Start>
            <DatasetControl.ViewSwitcher />
        </DatasetControl.Header.Start>
        <DatasetControl.Header.End>
            <DatasetControl.QuickFind />
        </DatasetControl.Header.End>
    </DatasetControl.Header>
    <DatasetControl.Body>
        <Map.Leaflet.Root fieldMapping={FIELD_MAPPING}>
            <OfficeCount />
        </Map.Leaflet.Root>
    </DatasetControl.Body>
</DatasetControl.Root>
