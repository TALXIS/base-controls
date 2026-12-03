import { DatasetControl, ILeaflet, IRibbonCommand, LeafletMap, Map, useDataProvider, useDatasetControl, useEventEmitter, useMap, useMapModule, useMapRecords } from '@talxis/base-controls'
import type { IDataProviderEventListeners } from '@talxis/client-libraries'
import { DefaultButton, PrimaryButton, Stack } from '@fluentui/react'
import { FIELD_MAPPING, VISITED } from './data'
import { loadTrip } from './views'
import { TRIP_COMPONENTS } from './TripPostcard'

//covers the control while the provider loads, such as for a search
const LoadingCover = () => {
    const control = useDatasetControl()
    const hide = React.useRef<() => void>()
    useEventEmitter<IDataProviderEventListeners>(useDataProvider(), 'onLoading', isLoading => {
        hide.current?.()
        hide.current = isLoading ? control.loading.show('Loading map data…') : undefined
    })
    return null
}

//the ribbon calls onLoad again on every selection, such as one made in a popup
const TripRibbon = () => {
    const provider = useDataProvider()

    const onLoad = (): IRibbonCommand[] => {
        const capitals = provider.getSelectedRecordIds().map(id => provider.getRecordsMap()[id])
        if (capitals.length === 0) {
            return []
        }
        const markVisited = async () => {
            capitals.forEach(capital => capital.setValue('status', VISITED))
            await provider.save(capitals)
        }
        return [{ id: 'markVisited', label: `Mark ${capitals.length} as visited`, icon: { name: 'CheckMark' }, onExecute: markVisited }]
    }

    return <DatasetControl.Ribbon onLoad={onLoad} />
}

//flies Leaflet's own map from capital to capital, west to east
const Tour = () => {
    const map = useMap()
    const leaflet = useMapModule('library') as ILeaflet
    const stops = useMapRecords().sort((a, b) => map.getPoint(a)!.longitude - map.getPoint(b)!.longitude)
    const stop = React.useRef(-1)

    const next = () => {
        stop.current = (stop.current + 1) % stops.length
        const { latitude, longitude } = map.getPoint(stops[stop.current])!
        leaflet.getInstance()?.flyTo([latitude, longitude], 11)
    }

    const showAll = () => {
        stop.current = -1
        map.services.get('viewport').fit()
    }

    return <Stack horizontal tokens={{ childrenGap: 8 }}>
        <PrimaryButton text='Next capital' onClick={next} />
        <DefaultButton text='Show all' onClick={showAll} />
    </Stack>
}

//the map in the body draws the provider loadTrip returns
const GridExample = () => <DatasetControl onLoad={loadTrip} height='560px' components={{ skeleton: { onRender: props => <Map.Ui.Skeleton {...props} /> } }}>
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
        <LeafletMap fieldMapping={FIELD_MAPPING} components={TRIP_COMPONENTS}>
            <LoadingCover />
            <Tour />
        </LeafletMap>
    </DatasetControl.Body>
</DatasetControl>
