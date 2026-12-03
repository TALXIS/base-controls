import React from 'react'
import { Label, Stack, Text } from '@fluentui/react'
import { TwoOptions, usePcfContext } from '@talxis/base-controls'

const GridExample = () => {
    const context = usePcfContext()
    const [isActive, setIsActive] = React.useState(true)
    return <Stack tokens={{ childrenGap: 8 }} styles={{ root: { maxWidth: 360 } }}>
        <Label>Status</Label>
        <TwoOptions
            context={context}
            parameters={{
                value: {
                    raw: isActive,
                    attributes: { Options: [{ Value: 0, Label: 'Inactive', Color: '#8a8886' }, { Value: 1, Label: 'Active', Color: '#107c10' }] },
                },
                EnableOptionSetColors: { raw: true },
            }}
            onNotifyOutputChanged={outputs => setIsActive(outputs.value ?? false)} />
        <Text>Reported value: {String(isActive)}</Text>
    </Stack>
}
