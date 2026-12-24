import React from 'react'
import { Stack } from '@fluentui/react'
import { DatasetControl, Field, Map } from '@talxis/frontend'
import { loadSites, STATUSES } from './sites'
import { SITE_MARKER } from './SiteMarker'

const FIELD_MAPPING = { latitude: 'lat', longitude: 'lng' }

const GridExample = () => <DatasetControl.Root onLoad={loadSites}>
    <Map.Leaflet.Root fieldMapping={FIELD_MAPPING} height='460px' components={{ marker: SITE_MARKER }}>
        <Stack horizontal wrap tokens={{ childrenGap: 8, padding: '8px 0 0' }}>
            {STATUSES.map(status => <Field.OptionSet key={status.Value} label={status.Label} color={status.Color} />)}
        </Stack>
    </Map.Leaflet.Root>
</DatasetControl.Root>
