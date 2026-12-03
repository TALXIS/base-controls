import { DatasetControl, DatasetControlUiEmptyStateComponents, ILeaflet, IRibbonCommand, LeafletMap, Map, useDataProvider, useDatasetControl, useEventEmitter, useMap, useMapModule, useMapRecords, useTheme } from '@talxis/base-controls'
import type { IDataProviderEventListeners } from '@talxis/client-libraries'
import React from 'react'
import { DefaultButton, PrimaryButton, Stack, Text } from '@fluentui/react'
import { FIELD_MAPPING, VISITED } from './data'
import { loadTrip } from './views'
import { PinLegend } from './TripPin'
import { TRIP_COMPONENTS } from './TripPostcard'

//covers the control while the provider loads, such as for a search
const LoadingCover = () => {
    const control = useDatasetControl()
    const hide = React.useRef<() => void>()
    useEventEmitter<IDataProviderEventListeners>(useDataProvider(), 'onLoading', (isLoading: boolean) => {
        hide.current?.()
        hide.current = isLoading ? control.loading.show('Loading map data…') : undefined
    })
    return null
}

//the ribbon calls onLoad again on every selection, such as one made in a popup
const TripRibbon = () => {
    const provider = useDataProvider()

    const onLoad = (): IRibbonCommand[] => {
        const capitals = provider.getSelectedRecordIds()
            .map(id => provider.getRecordsMap()[id])
            .filter(capital => Number(capital.getValue('status')) !== VISITED)
        if (capitals.length === 0) {
            return []
        }
        const markVisited = async () => {
            capitals.forEach(capital => capital.setValue('status', VISITED))
            await provider.save(capitals)
            provider.setSelectedRecordIds([])
        }
        return [{ id: 'markVisited', label: `Mark ${capitals.length} as visited`, icon: { name: 'CheckMark' }, onExecute: markVisited }]
    }

    return <DatasetControl.Ribbon onLoad={onLoad} />
}

//flies Leaflet's own map from capital to capital, west to east
const Tour = () => {
    const map = useMap()
    const leaflet = useMapModule('library') as ILeaflet
    const stops = [...useMapRecords()].sort((a, b) => map.getPoint(a)!.longitude - map.getPoint(b)!.longitude)
    const [stop, setStop] = React.useState(-1)
    //a search or another view starts the tour over
    useEventEmitter<IDataProviderEventListeners>(useDataProvider(), 'onNewDataLoaded', () => setStop(-1))
    const capital = stops[stop]

    const next = () => {
        const nextStop = (stop + 1) % stops.length
        const { latitude, longitude } = map.getPoint(stops[nextStop])!
        leaflet.getInstance()?.flyTo([latitude, longitude], 11)
        setStop(nextStop)
    }

    const showAll = () => {
        setStop(-1)
        map.services.get('viewport').fit()
    }

    return <Stack horizontal wrap verticalAlign='center' tokens={{ childrenGap: 8 }}>
        <PrimaryButton text={capital ? 'Next capital' : 'Start the tour'} iconProps={{ iconName: 'Airplane' }} disabled={stops.length === 0} onClick={next} />
        <DefaultButton text='Show all' onClick={showAll} />
        {capital && <Text>{stop + 1} of {stops.length}: <b>{capital.getFormattedValue('name')}</b>, {capital.getFormattedValue('country')}</Text>}
    </Stack>
}

//map tiles do not follow the app's theme
const DARK_TILES = {
    tileUrl: 'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}',
    attribution: 'Tiles &copy; <a href="https://www.esri.com">Esri</a>',
}

const TripMap = () => <LeafletMap fieldMapping={FIELD_MAPPING} components={TRIP_COMPONENTS} {...(useTheme().isInverted ? DARK_TILES : {})}>
    <LoadingCover />
    {/* children draw under the map */}
    <Stack horizontal wrap horizontalAlign='space-between' verticalAlign='center' tokens={{ childrenGap: 8, padding: '8px 0 0' }}>
        <Tour />
        <PinLegend />
    </Stack>
</LeafletMap>

//the map draws the provider loadTrip returns
const GridExample = () => <DatasetControl onLoad={loadTrip} height='600px' components={{ skeleton: { onRender: props => <Map.Ui.Skeleton {...props} /> } }}>
    <DatasetControl.Header>
        <DatasetControl.Header.Start>
            <DatasetControl.ViewSwitcher />
        </DatasetControl.Header.Start>
        <DatasetControl.Header.End>
            <TripRibbon />
            <DatasetControl.QuickFind />
        </DatasetControl.Header.End>
    </DatasetControl.Header>
    <DatasetControl.Body>
        {/* a search without matches shows this in place of a map of nowhere */}
        <DatasetControl.EmptyState components={{ onRenderText: props => DatasetControlUiEmptyStateComponents.onRenderText({ ...props, text: 'No capital matches. Clear the search or pick another view.' }) }}>
            <TripMap />
        </DatasetControl.EmptyState>
    </DatasetControl.Body>
</DatasetControl>
