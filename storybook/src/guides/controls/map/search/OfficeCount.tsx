import React from 'react'
import { useMapRecords } from '@talxis/base-controls'
import { Text } from '@fluentui/react'

export const OfficeCount = () => {
    const offices = useMapRecords()
    return <Text block styles={{ root: { paddingTop: 8 } }}>
        {offices.length === 0 ? 'No match: the map keeps its view' : `${offices.length} ${offices.length === 1 ? 'office' : 'offices'} on the map`}
    </Text>
}
