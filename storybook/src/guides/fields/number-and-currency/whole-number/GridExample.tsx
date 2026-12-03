import React from 'react'
import { Label, Stack, Text } from '@fluentui/react'
import { Decimal, usePcfContext } from '@talxis/base-controls'

const GridExample = () => {
    const context = usePcfContext()
    const [seats, setSeats] = React.useState<number | null>(12)
    return <Stack tokens={{ childrenGap: 8 }} styles={{ root: { maxWidth: 360 } }}>
        <Label>Seats</Label>
        <Decimal
            context={context}
            parameters={{
                value: { raw: seats, type: 'Whole.None' },
                EnableSpinButton: { raw: true },
            }}
            onNotifyOutputChanged={outputs => setSeats(typeof outputs.value === 'number' ? outputs.value : null)} />
        <Text>Reported value: {seats ?? 'empty'}</Text>
    </Stack>
}
