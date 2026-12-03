import React from 'react'
import { Label, Stack, Text } from '@fluentui/react'
import { DateTime, usePcfContext } from '@talxis/base-controls'

const WEEKENDS = [0, 6]
const BANK_HOLIDAYS = ['2026-04-03', '2026-04-06', '2026-05-04']

const GridExample = () => {
    const context = usePcfContext()
    const [delivery, setDelivery] = React.useState<Date | null>(new Date(2026, 3, 1))
    return <Stack tokens={{ childrenGap: 8 }} styles={{ root: { maxWidth: 360 } }}>
        <Label>Delivery day</Label>
        <DateTime
            context={context}
            parameters={{
                value: { raw: delivery, attributes: { Format: 'DateOnly', Behavior: 2 } },
                RestrictedDaysOfWeek: { raw: JSON.stringify(WEEKENDS) },
                RestrictedDates: { raw: JSON.stringify(BANK_HOLIDAYS) },
            }}
            onNotifyOutputChanged={outputs => setDelivery(outputs.value instanceof Date ? outputs.value : null)} />
        <Text>Reported value: {delivery?.toDateString() ?? 'empty'}</Text>
    </Stack>
}
