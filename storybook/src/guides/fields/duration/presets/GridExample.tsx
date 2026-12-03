import React from 'react'
import { Label, Stack, Text } from '@fluentui/react'
import { Duration, usePcfContext } from '@talxis/base-controls'

const SLOT_LENGTHS = [15, 30, 45, 60, 90, 120]

const GridExample = () => {
    const context = usePcfContext()
    const [minutes, setMinutes] = React.useState<number | null>(30)
    return <Stack tokens={{ childrenGap: 8 }} styles={{ root: { maxWidth: 360 } }}>
        <Label>Appointment slot</Label>
        <Duration
            context={context}
            parameters={{
                value: { raw: minutes },
                DurationOptions: { raw: JSON.stringify(SLOT_LENGTHS) },
            }}
            onNotifyOutputChanged={outputs => setMinutes(typeof outputs.value === 'number' ? outputs.value : null)} />
        <Text>Reported value: {minutes === null ? 'empty' : `${minutes} minutes`}</Text>
    </Stack>
}
