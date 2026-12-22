import React from 'react'
import { CircleMarker, Polyline, Popup } from 'react-leaflet'
import { useMap, useMapRecords, usePcfContext, useTheme } from '@talxis/frontend'
import { DELIVERIES, IDelivery } from './deliveries'

export const DeliveriesLayer = () => {
    const theme = useTheme()
    const map = useMap()
    const stores = useMapRecords().map(store => map.getPoint(store)!)
    const { formatting } = usePcfContext()
    const color = theme.palette.green

    const getNearestStore = (delivery: IDelivery) => {
        const getDistance = (store: typeof stores[number]) => Math.hypot(store.latitude - delivery.lat, store.longitude - delivery.lng)
        return [...stores].sort((a, b) => getDistance(a) - getDistance(b))[0]
    }

    return <>
        {DELIVERIES.map(delivery => {
            const store = getNearestStore(delivery)
            return <React.Fragment key={delivery.id}>
                <Polyline positions={[[store.latitude, store.longitude], [delivery.lat, delivery.lng]]} pathOptions={{ color, weight: 2, dashArray: '4 6' }} />
                <CircleMarker center={[delivery.lat, delivery.lng]} radius={6 + delivery.total / 30} pathOptions={{ color, fillOpacity: 0.5, weight: 2 }}>
                    <Popup>{delivery.customer}: {formatting.formatCurrency(delivery.total, 0, '£')}</Popup>
                </CircleMarker>
            </React.Fragment>
        })}
    </>
}
