import React from 'react'
import dayjs from 'dayjs'
import { Label, Stack, Text } from '@fluentui/react'
import { DateTime, usePcfContext } from '@talxis/base-controls'

const GridExample = () => {
    const context = usePcfContext()
    const today = dayjs().startOf('day')
    const [booking, setBooking] = React.useState<Date | null>(today.add(7, 'day').toDate())
    return <Stack tokens={{ childrenGap: 8 }} styles={{ root: { maxWidth: 360 } }}>
        <Label>Table booking, up to 60 days ahead</Label>
        <DateTime
            context={context}
            parameters={{ value: { raw: booking, attributes: { Format: 'DateOnly', Behavior: 2 } } }}
            onNotifyOutputChanged={outputs => setBooking(outputs.value instanceof Date ? outputs.value : null)}
            onOverrideComponentProps={props => ({
                ...props,
                minDate: today.toDate(),
                maxDate: today.add(60, 'day').toDate(),
                allowTextInput: false,
            })} />
        <Text>Reported value: {booking?.toDateString() ?? 'empty'}</Text>
    </Stack>
}
