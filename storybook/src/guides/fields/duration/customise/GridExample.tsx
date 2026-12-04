import React from 'react'
import { Stack, Text, useTheme } from '@fluentui/react'
import { Duration, FormUi, usePcfContext } from '@talxis/base-controls'

const GridExample = () => {
    const context = usePcfContext()
    const theme = useTheme()
    const [minutes, setMinutes] = React.useState<number | null>(null)
    return <Stack styles={{ root: { maxWidth: 480 } }}>
        <FormUi.Section label="Sourdough loaf">
            <FormUi.Cell id="baking" label="Baking time">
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
            </FormUi.Cell>
        </FormUi.Section>
    </Stack>
}
