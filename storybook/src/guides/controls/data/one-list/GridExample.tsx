import React from 'react'
import { Stack } from '@fluentui/react'
import { createEditingModule, DatasetControl, Grid, Map } from '@talxis/frontend'
import { loadVisits } from './visits'
import { VISIT_MARKER } from './VisitMarker'
import { DayProgress } from './DayProgress'

const HALF = { root: { flexBasis: 340 } }
const FIELD_MAPPING = { latitude: 'lat', longitude: 'lng' }

const GridExample = () => <DatasetControl.Root onLoad={loadVisits}>
    <DatasetControl.Body>
        <DayProgress />
        <Stack horizontal wrap tokens={{ childrenGap: 12 }}>
            <Stack.Item grow styles={HALF}>
                <Grid.ClientSide enableOptionSetColors modules={[createEditingModule({ enableAutoSave: true })]} />
            </Stack.Item>
            <Stack.Item grow styles={HALF}>
                <Map.Leaflet.Root fieldMapping={FIELD_MAPPING} height='340px' components={{ marker: VISIT_MARKER }} />
            </Stack.Item>
        </Stack>
    </DatasetControl.Body>
</DatasetControl.Root>
