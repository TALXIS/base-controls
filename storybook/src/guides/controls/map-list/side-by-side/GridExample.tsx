import React from 'react'
import { Map, Grid, createRowSelectionModule, DatasetControl, IGrid, ILeaflet, IMap } from '@talxis/base-controls'
import { Stack } from '@fluentui/react'
import { loadStores } from './stores'
import { SelectedPin } from './SelectedPin'

const FIELD_MAPPING = { latitude: 'lat', longitude: 'lng' }

const GridExample = () => {
    const mapRef = React.useRef<IMap>()

    const onGridSetup = (grid: IGrid) => {
        grid.hooks.openRecord.add(request => {
            request.isHandled = true
            const map = mapRef.current
            const point = map?.getPoint(request.record)
            if (map && point) {
                (map.modules.get('library') as ILeaflet).getInstance()?.flyTo({ lat: point.latitude, lng: point.longitude }, 13)
            }
        })
    }

    return <DatasetControl.Root onLoad={loadStores}>
        <DatasetControl.Header>
            <DatasetControl.Header.End>
                <DatasetControl.QuickFind />
            </DatasetControl.Header.End>
        </DatasetControl.Header>
        <DatasetControl.Body>
            <Stack horizontal wrap tokens={{ childrenGap: 12 }}>
                <Stack.Item grow styles={{ root: { flexBasis: 340 } }}>
                    <Grid.ClientSide onSetup={onGridSetup} modules={[createRowSelectionModule({ mode: 'multiple' })]} />
                </Stack.Item>
                <Stack.Item grow styles={{ root: { flexBasis: 340 } }}>
                    <Map.Leaflet.Root
                        fieldMapping={FIELD_MAPPING}
                        height='360px'
                        onReady={map => mapRef.current = map}
                        components={{ marker: { pin: { onRenderPin: props => <SelectedPin {...props} /> } } }} />
                </Stack.Item>
            </Stack>
        </DatasetControl.Body>
    </DatasetControl.Root>
}
