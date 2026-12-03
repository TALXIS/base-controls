import React from 'react'
import { Label, Stack, Text } from '@fluentui/react'
import { MultiSelectOptionSet, usePcfContext } from '@talxis/base-controls'
import { DAYS } from './days'

const GridExample = () => {
    const context = usePcfContext()
    const [days, setDays] = React.useState<number[] | null>([1, 3])
    return <Stack tokens={{ childrenGap: 8 }} styles={{ root: { maxWidth: 360 } }}>
        <Label>Delivery days</Label>
        <MultiSelectOptionSet
            context={context}
            parameters={{ value: { raw: days, attributes: { Options: DAYS } } }}
            onNotifyOutputChanged={outputs => setDays(outputs.value ?? null)} />
        <Text>Reported value: {days?.length ? `[${days.join(', ')}]` : 'empty'}</Text>
    </Stack>
}
