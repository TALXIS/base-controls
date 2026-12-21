import React from 'react'
import { Stack, Text, useTheme } from '@fluentui/react'
import { Form, Duration, usePcfContext } from '@talxis/base-controls'

const GridExample = () => {
    const context = usePcfContext()
    const theme = useTheme()
    const [minutes, setMinutes] = React.useState<number | null>(null)
    return <Stack styles={{ root: { maxWidth: 480 } }}>
        <Form.Ui.Section label="Sourdough loaf">
            <Form.Ui.Cell id="baking" label="Baking time">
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
                        onRenderOption: (option, defaultRender) => <Stack horizontal verticalAlign="center" tokens={{ childrenGap: 8 }}>
                            {defaultRender?.(option)}
                            <Text variant="small" styles={{ root: { color: theme.semanticColors.bodySubtext } }}>{option?.key} min</Text>
                        </Stack>,
                    })} />
            </Form.Ui.Cell>
        </Form.Ui.Section>
    </Stack>
}
