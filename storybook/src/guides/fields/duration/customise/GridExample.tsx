import React from 'react'
import { Label, Stack, Text } from '@fluentui/react'
import { Duration, usePcfContext } from '@talxis/base-controls'

const GridExample = () => {
    const context = usePcfContext()
    const [minutes, setMinutes] = React.useState<number | null>(null)
    return <Stack tokens={{ childrenGap: 8 }} styles={{ root: { maxWidth: 360 } }}>
        <Label>Cooking time</Label>
        <Duration
            context={context}
            parameters={{
                value: { raw: minutes },
                DurationOptions: { raw: JSON.stringify([10, 20, 30, 45, 60, 90]) },
            }}
            onNotifyOutputChanged={outputs => setMinutes(typeof outputs.value === 'number' ? outputs.value : null)}
            onOverrideComponentProps={props => ({
                ...props,
                placeholder: 'Type or pick, such as 25 minutes',
                onRenderOption: (option, defaultRender) => <Stack horizontal verticalAlign="center" tokens={{ childrenGap: 8 }}>
                    {defaultRender?.(option)}
                    <Text variant="small">{option?.key} min</Text>
                </Stack>,
            })} />
        <Text>Reported value: {minutes === null ? 'empty' : `${minutes} minutes`}</Text>
    </Stack>
}
