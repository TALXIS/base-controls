import React from 'react'
import { useMapRecords } from '@talxis/base-controls'
import { Text } from '@fluentui/react'

export const OfficeCount = () => {
    const offices = useMapRecords()
    return <Text block styles={{ root: { paddingTop: 8 } }}>
        {offices.length === 0 ? 'No office matches. The map shows where you are instead.' : `${offices.length} offices on the map`}
    </Text>
}
