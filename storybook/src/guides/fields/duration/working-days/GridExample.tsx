import React from 'react'
import { Label, Stack, Text } from '@fluentui/react'
import { Duration, usePcfContext } from '@talxis/base-controls'

const GridExample = () => {
    const context = usePcfContext()
    const [minutes, setMinutes] = React.useState<number | null>(3 * 8 * 60)
    return <Stack tokens={{ childrenGap: 8 }} styles={{ root: { maxWidth: 360 } }}>
        <Label>Estimated effort</Label>
        <Duration
            context={context}
            parameters={{
                value: { raw: minutes },
                HoursPerDay: { raw: 8 },
            }}
            onNotifyOutputChanged={outputs => setMinutes(typeof outputs.value === 'number' ? outputs.value : null)} />
        <Text>Reported value: {minutes === null ? 'empty' : `${minutes} minutes`}</Text>
    </Stack>
}
