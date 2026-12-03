import React from 'react'
import { Label, Stack, Text } from '@fluentui/react'
import { Decimal, usePcfContext } from '@talxis/base-controls'

const GridExample = () => {
    const context = usePcfContext()
    const [area, setArea] = React.useState<number | null>(86.5)
    return <Stack tokens={{ childrenGap: 8 }} styles={{ root: { maxWidth: 360 } }}>
        <Label>Floor area</Label>
        <Decimal
            context={context}
            parameters={{ value: { raw: area, type: 'Decimal', attributes: { Precision: 1 } } }}
            onNotifyOutputChanged={outputs => setArea(typeof outputs.value === 'number' ? outputs.value : null)}
            onOverrideComponentProps={props => ({ ...props, suffix: 'm²' })} />
        <Text>Reported value: {area ?? 'empty'}</Text>
    </Stack>
}
