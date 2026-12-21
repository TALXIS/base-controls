import React from 'react'
import { CircleMarker, Popup } from 'react-leaflet'
import { useTheme } from '@fluentui/react'
import { usePcfContext } from '@talxis/base-controls'
import { DELIVERIES } from './deliveries'

export const DeliveriesLayer = () => {
    const theme = useTheme()
    const { formatting } = usePcfContext()
    return <>
        {DELIVERIES.map(delivery => <CircleMarker
            key={delivery.id}
            center={[delivery.lat, delivery.lng]}
            radius={6 + delivery.total / 30}
            pathOptions={{ color: theme.palette.green, fillColor: theme.palette.green, fillOpacity: 0.5, weight: 2 }}>
            <Popup>{delivery.id}: {delivery.customer}, {formatting.formatCurrency(delivery.total, 2, '£')}</Popup>
        </CircleMarker>)}
    </>
}
