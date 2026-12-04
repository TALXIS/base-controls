import React from 'react'
import { ILeaflet, useMap, useMapModule, useMapRecords } from '@talxis/base-controls'
import type { IRecord } from '@talxis/client-libraries'

//the map's records whose pins are in view, updated after every pan and zoom
export const useBoundsRecords = (): IRecord[] => {
    const map = useMap()
    const leaflet = useMapModule('library') as ILeaflet
    const records = useMapRecords()
    const [instance, setInstance] = React.useState(() => leaflet.getInstance())
    const [bounds, setBounds] = React.useState(() => instance?.getBounds())

    React.useEffect(() => leaflet.events.addEventListener('onInstanceReady', setInstance), [leaflet])

    React.useEffect(() => {
        if (!instance) {
            return
        }
        const onMoveEnd = () => setBounds(instance.getBounds())
        instance.on('moveend', onMoveEnd)
        onMoveEnd()
        return () => {
            instance.off('moveend', onMoveEnd)
        }
    }, [instance])

    return records.filter(record => {
        const point = map.getPoint(record)
        return !!bounds && !!point && bounds.contains([point.latitude, point.longitude])
    })
}
