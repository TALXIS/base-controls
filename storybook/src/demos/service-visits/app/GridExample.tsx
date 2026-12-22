import React from 'react'
import { createRowSelectionModule, DatasetControl, Grid, Map, useTheme } from '@talxis/frontend'
import type { IGrid, ILeaflet, ILeafletComponents, IMap } from '@talxis/frontend'
import { Stack } from '@fluentui/react'
import { VisitCard } from './VisitCard'
import { VISIT_PIN } from './VisitPin'
import { VisitsRibbon } from './VisitsRibbon'
import { loadVisits } from './views'

const FIELD_MAPPING = { latitude: 'lat', longitude: 'lng' }
const MAP_COMPONENTS: ILeafletComponents = { marker: { pin: VISIT_PIN, popup: { onRender: () => <VisitCard /> } } }

//map tiles do not follow the app's theme
const DARK_TILES = {
    tileUrl: 'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}',
    attribution: 'Tiles &copy; <a href="https://www.esri.com">Esri</a>',
}

const gridModules = [createRowSelectionModule({ mode: 'multiple' })]

//beside each other, or one under the other on a phone
const LIST_STYLES = { root: { flex: '2 1 340px' } }
const MAP_STYLES = { root: { flex: '3 1 340px' } }

export const GridExample = () => {
    const isDark = useTheme().isInverted
    const mapRef = React.useRef<IMap>()

    const onGridSetup = (grid: IGrid) => {
        //a click on a customer picks the visit and flies to its pin
        grid.hooks.openRecord.add(request => {
            request.isHandled = true
            const point = mapRef.current?.getPoint(request.record)
            if (point) {
                (mapRef.current?.modules.get('library') as ILeaflet).getInstance()?.flyTo([point.latitude, point.longitude], 13)
            }
        })
    }

    return <DatasetControl.Root onLoad={loadVisits}>
        <DatasetControl.Header>
            <DatasetControl.Header.Start>
                <DatasetControl.ViewSwitcher />
            </DatasetControl.Header.Start>
            <DatasetControl.Header.End>
                <VisitsRibbon />
                <DatasetControl.QuickFind />
            </DatasetControl.Header.End>
        </DatasetControl.Header>
        <DatasetControl.Body>
            {/* both draw the same records, and share the search and the selection */}
            <Stack horizontal wrap tokens={{ childrenGap: 12 }}>
                <Stack.Item styles={LIST_STYLES}>
                    <Grid.ClientSide enableOptionSetColors modules={gridModules} onSetup={onGridSetup} />
                </Stack.Item>
                <Stack.Item styles={MAP_STYLES}>
                    <Map.Leaflet.Root fieldMapping={FIELD_MAPPING} height='580px' components={MAP_COMPONENTS} onReady={map => { mapRef.current = map }} {...(isDark ? DARK_TILES : {})} />
                </Stack.Item>
            </Stack>
        </DatasetControl.Body>
    </DatasetControl.Root>
}
