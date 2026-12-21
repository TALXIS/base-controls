import React from 'react'
import { Map, DatasetControl, useDataProviderEvents } from '@talxis/base-controls'
import { DefaultButton, Stack, Text } from '@fluentui/react'
import { loadVenues } from './venues'
import { VenuePin, VenuePopup } from './VenueMarker'

const FIELD_MAPPING = { latitude: 'lat', longitude: 'lng' }

const Roadshow = () => {
    const provider = useDataProviderEvents(['onRecordsSelected'])
    const venues = provider.getSelectedRecordIds().map(id => provider.getRecordsMap()[id].getFormattedValue('name'))
    return <Stack horizontal wrap verticalAlign='center' tokens={{ childrenGap: 12, padding: '8px 0 0' }}>
        <Text>Roadshow: {venues.length > 0 ? venues.join(', ') : 'no venues yet'}</Text>
        <DefaultButton text='Clear' disabled={venues.length === 0} onClick={() => provider.setSelectedRecordIds([])} />
    </Stack>
}

const GridExample = () => <DatasetControl.Root onLoad={loadVenues}>
    <Map.Leaflet.Root
        fieldMapping={FIELD_MAPPING}
        height='480px'
        components={{ marker: { pin: { onRenderPin: props => <VenuePin {...props} /> }, popup: { onRender: () => <VenuePopup /> } } }}>
        <Roadshow />
    </Map.Leaflet.Root>
</DatasetControl.Root>
