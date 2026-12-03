import React from 'react'
import { ILeaflet, useMap, useMapModule, useMapRecords } from '@talxis/base-controls'
import { ActionButton, DefaultButton, Stack } from '@fluentui/react'

export const CityButtons = () => {
    const map = useMap()
    const leaflet = useMapModule('library') as ILeaflet
    const cities = useMapRecords()

    const flyTo = (cityId: string) => {
        const point = map.getPoint(cities.find(city => city.getRecordId() === cityId)!)!
        leaflet.getInstance()?.flyTo({ lat: point.latitude, lng: point.longitude }, 11)
    }

    return <Stack horizontal wrap verticalAlign='center' tokens={{ childrenGap: 4, padding: '8px 0 0' }}>
        {cities.map(city => <ActionButton key={city.getRecordId()} iconProps={{ iconName: 'POI' }} text={city.getFormattedValue('name')} onClick={() => flyTo(city.getRecordId())} />)}
        <DefaultButton text='Show all' iconProps={{ iconName: 'ZoomToFit' }} onClick={() => map.services.get('viewport').fit()} />
    </Stack>
}
