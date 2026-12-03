import React from 'react'
import { Label, Stack, Text } from '@fluentui/react'
import { Decimal, usePcfContext } from '@talxis/base-controls'

const GridExample = () => {
    const context = usePcfContext()
    const [budget, setBudget] = React.useState<number | null>(48500)
    return <Stack tokens={{ childrenGap: 8 }} styles={{ root: { maxWidth: 360 } }}>
        <Label>Budget</Label>
        <Decimal
            context={context}
            parameters={{
                value: {
                    raw: budget,
                    type: 'Currency',
                    formatted: budget === null ? undefined : context.formatting.formatCurrency(budget, 2),
                    attributes: { Precision: 2 },
                },
            }}
            onNotifyOutputChanged={outputs => setBudget(typeof outputs.value === 'number' ? outputs.value : null)} />
        <Text>Reported value: {budget ?? 'empty'}</Text>
    </Stack>
}
