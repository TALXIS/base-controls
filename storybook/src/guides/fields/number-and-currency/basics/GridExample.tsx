import React from 'react'
import { Label, Stack, Text } from '@fluentui/react'
import { Decimal, usePcfContext } from '@talxis/base-controls'

const GridExample = () => {
    const context = usePcfContext()
    const [weight, setWeight] = React.useState<number | null>(1250.5)
    return <Stack tokens={{ childrenGap: 8 }} styles={{ root: { maxWidth: 360 } }}>
        <Label>Shipment weight (kg)</Label>
        <Decimal
            context={context}
            parameters={{ value: { raw: weight, type: 'Decimal', attributes: { Precision: 2 } } }}
            onNotifyOutputChanged={outputs => setWeight(typeof outputs.value === 'number' ? outputs.value : null)} />
        <Text>Reported value: {weight ?? 'empty'}</Text>
    </Stack>
}
