import React from 'react'
import { Label, Stack, Text } from '@fluentui/react'
import { DateTime, usePcfContext } from '@talxis/base-controls'

const GridExample = () => {
    const context = usePcfContext()
    const [opening, setOpening] = React.useState<Date | null>(new Date(2026, 2, 16))
    return <Stack tokens={{ childrenGap: 8 }} styles={{ root: { maxWidth: 360 } }}>
        <Label>Store opening</Label>
        <DateTime
            context={context}
            parameters={{ value: { raw: opening, attributes: { Format: 'DateOnly', Behavior: 2 } } }}
            onNotifyOutputChanged={outputs => setOpening(outputs.value instanceof Date ? outputs.value : null)} />
        <Text>Reported value: {opening?.toDateString() ?? 'empty'}</Text>
    </Stack>
}
