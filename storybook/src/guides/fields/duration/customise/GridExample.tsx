import React from 'react'
import { Icon, Label, Stack, Text, useTheme } from '@fluentui/react'
import { Duration, usePcfContext } from '@talxis/base-controls'

const GridExample = () => {
    const context = usePcfContext()
    const theme = useTheme()
    const [minutes, setMinutes] = React.useState<number | null>(null)
    return <Stack tokens={{ childrenGap: 12 }} styles={{ root: { maxWidth: 360, padding: 20, borderRadius: 8, background: theme.semanticColors.bodyBackground, boxShadow: theme.effects.elevation8 } }}>
        <Stack horizontal verticalAlign="center" tokens={{ childrenGap: 12 }}>
            <Icon iconName="Breakfast" styles={{ root: { fontSize: 22, padding: 10, borderRadius: 8, color: theme.palette.white, background: theme.palette.orange } }} />
            <Text variant="large" styles={{ root: { fontWeight: 600 } }}>Sourdough loaf</Text>
        </Stack>
        <Stack tokens={{ childrenGap: 4 }}>
            <Label>Baking time</Label>
            <Duration
                context={context}
                parameters={{
                    value: { raw: minutes },
                    DurationOptions: { raw: JSON.stringify([20, 30, 45, 60, 90]) },
                }}
                onNotifyOutputChanged={outputs => setMinutes(typeof outputs.value === 'number' ? outputs.value : null)}
                onOverrideComponentProps={props => ({
                    ...props,
                    placeholder: 'Type or pick, such as 40 minutes',
                    onRenderOption: (option, defaultRender) => <Stack horizontal horizontalAlign="space-between" verticalAlign="center" styles={{ root: { width: '100%' } }}>
                        {defaultRender?.(option)}
                        <Text variant="small" styles={{ root: { color: theme.semanticColors.bodySubtext } }}>{option?.key} min</Text>
                    </Stack>,
                })} />
        </Stack>
    </Stack>
}
