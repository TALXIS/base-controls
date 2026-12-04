import React from 'react'
import { IMapUiMarkerComponents, IMapUiMarkerPinProps, Map, MapUiMarkerComponents, useMapRecord, usePcfContext } from '@talxis/base-controls'
import { Icon, Stack, Text } from '@fluentui/react'
import { STATUSES } from './stores'

const FLAGSHIP_SIZE = 500

const getStatusColor = (status: unknown) => STATUSES.find(option => option.Value === Number(status))?.Color

const StorePin = (props: IMapUiMarkerPinProps) => {
    const store = useMapRecord()
    return <Map.Ui.MarkerPin {...props} color={getStatusColor(store.getValue('status'))} />
}

//turned back upright inside the turned teardrop
const StoreDot = (props: React.HTMLAttributes<HTMLDivElement>) => Number(useMapRecord().getValue('sizesqm')) >= FLAGSHIP_SIZE
    ? <Icon iconName='FavoriteStarFill' style={{ color: 'white', fontSize: 12, transform: 'rotate(45deg)' }} />
    : MapUiMarkerComponents.onRenderDot(props)

export const STORE_PINS: Partial<IMapUiMarkerComponents> = {
    onRenderPin: props => <StorePin {...props} />,
    onRenderDot: props => <StoreDot {...props} />,
}

export const PinLegend = () => {
    const { formatting } = usePcfContext()
    return <Stack horizontal wrap tokens={{ childrenGap: 16, padding: '8px 0 0' }}>
        {STATUSES.map(status => <Text key={status.Value} variant='small'>
            <Icon iconName='CircleFill' style={{ color: status.Color }} /> {status.Label}
        </Text>)}
        <Text variant='small'><Icon iconName='FavoriteStarFill' /> Flagship, {formatting.formatInteger(FLAGSHIP_SIZE)} m² or more</Text>
    </Stack>
}
