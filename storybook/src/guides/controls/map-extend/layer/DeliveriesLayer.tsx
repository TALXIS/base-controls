import React from 'react'
import { CircleMarker, Popup } from 'react-leaflet'
import { useTheme } from '@fluentui/react'
import { DELIVERIES } from './deliveries'

export const DeliveriesLayer = () => {
    const theme = useTheme()
    return <>
        {DELIVERIES.map(delivery => <CircleMarker
            key={delivery.id}
            center={[delivery.lat, delivery.lng]}
            radius={6 + delivery.total / 30}
            pathOptions={{ color: theme.palette.green, fillColor: theme.palette.green, fillOpacity: 0.5, weight: 2 }}>
            <Popup>{delivery.id}: {delivery.customer}, £{delivery.total}</Popup>
        </CircleMarker>)}
    </>
}
