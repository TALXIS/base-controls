import React from 'react'
import { Label, Stack } from '@fluentui/react'
import { MultiSelectOptionSet, usePcfContext } from '@talxis/base-controls'
import { DAYS } from './days'

const GridExample = () => {
    const context = usePcfContext()
    const [days, setDays] = React.useState<number[] | null>([2, 4, 6])
    return <Stack tokens={{ childrenGap: 8 }} styles={{ root: { maxWidth: 360 } }}>
        <Label>Delivery days</Label>
        <MultiSelectOptionSet
            context={context}
            parameters={{
                value: { raw: days, attributes: { Options: DAYS } },
                EnableOptionSetColors: { raw: true },
            }}
            onNotifyOutputChanged={outputs => setDays(outputs.value ?? null)} />
    </Stack>
}
