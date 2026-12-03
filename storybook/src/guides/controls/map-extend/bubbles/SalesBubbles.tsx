import React from 'react'
import { useMap, useMapRecords } from '@talxis/base-controls'
import { useTheme } from '@fluentui/react'
import { CircleMarker } from 'react-leaflet'

export const SalesBubbles = () => {
    const map = useMap()
    const stores = useMapRecords()
    const theme = useTheme()

    return <>
        {stores.map(store => {
            const point = map.getPoint(store)!
            const sales = Number(store.getValue('sales'))
            return <CircleMarker
                key={store.getRecordId()}
                center={[point.latitude, point.longitude]}
                radius={8 + sales * 6}
                pathOptions={{ color: theme.palette.themePrimary, fillColor: theme.palette.themePrimary, fillOpacity: 0.2, weight: 1 }} />
        })}
    </>
}
