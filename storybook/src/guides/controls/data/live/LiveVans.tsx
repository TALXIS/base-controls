import React from 'react'
import { Stack, Toggle } from '@fluentui/react'
import { ILeafletComponents, Map, useDataProviderEvents, useMapRecord } from '@talxis/frontend'
import { getStatus } from './vans'
import { listenToVans } from './server'
import { VanList } from './VanList'

const FIELD_MAPPING = { latitude: 'lat', longitude: 'lng' }

const VanPin = (props: React.ComponentProps<typeof Map.Ui.Marker.Pin>) => <Map.Ui.Marker.Pin {...props} color={getStatus(useMapRecord())?.Color} />

const MARKER: ILeafletComponents['marker'] = { pin: { onRenderPin: props => <VanPin {...props} /> } }

export const LiveVans = () => {
    //a record reports onRecordLoaded when it is handed new values
    const provider = useDataProviderEvents(['onRecordLoaded'])
    const [isLive, setIsLive] = React.useState(false)

    React.useEffect(() => {
        if (!isLive) {
            return
        }
        return listenToVans(change => {
            const van = provider.getRecordsMap()[change.vanid]
            van.setRawData({ ...van.getRawData(), ...change })
        })
    }, [isLive, provider])

    return <Stack horizontal wrap tokens={{ childrenGap: 24 }}>
        <Stack.Item grow={2} styles={{ root: { flexBasis: 260 } }}>
            <Toggle label='Live from the vans' inlineLabel onText='On' offText='Off' checked={isLive} onChange={(_, checked) => setIsLive(!!checked)} />
            <VanList vans={provider.getRecords()} />
        </Stack.Item>
        <Stack.Item grow={3} styles={{ root: { flexBasis: 320 } }}>
            <Map.Leaflet.Root fieldMapping={FIELD_MAPPING} height='340px' components={{ marker: MARKER }} />
        </Stack.Item>
    </Stack>
}
