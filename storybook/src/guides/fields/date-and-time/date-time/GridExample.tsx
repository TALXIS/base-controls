import React from 'react'
import dayjs from 'dayjs'
import { Label, Stack, Text } from '@fluentui/react'
import { DateTime, usePcfContext } from '@talxis/base-controls'

const GridExample = () => {
    const context = usePcfContext()
    const [meeting, setMeeting] = React.useState<Date | null>(new Date(2026, 2, 16, 9, 30))
    return <Stack tokens={{ childrenGap: 8 }} styles={{ root: { maxWidth: 360 } }}>
        <Label>Kick-off meeting</Label>
        <DateTime
            context={context}
            parameters={{ value: { raw: meeting, attributes: { Format: 'DateAndTime', Behavior: 1 } } }}
            onNotifyOutputChanged={outputs => setMeeting(outputs.value instanceof Date ? outputs.value : null)} />
        <Text>Reported value: {meeting ? dayjs(meeting).format('dddd D MMMM YYYY, HH:mm') : 'empty'}</Text>
    </Stack>
}
