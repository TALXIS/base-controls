import React from 'react'
import { Stack } from '@fluentui/react'
import { Decimal, Duration, FormUi, usePcfContext } from '@talxis/base-controls'

const GridExample = () => {
    const context = usePcfContext()
    const readOnlyContext = { ...context, mode: { ...context.mode, isControlDisabled: true } }
    const [minutes, setMinutes] = React.useState<number | null>(3 * 8 * 60)
    const onChange = (value: unknown) => setMinutes(typeof value === 'number' ? value : null)
    return <Stack styles={{ root: { maxWidth: 480 } }}>
        <FormUi.Section label="Estimated effort" labelWidth={160}>
            <FormUi.Cell id="working-days" label="In 8-hour days">
                <Duration
                    context={context}
                    parameters={{ value: { raw: minutes }, HoursPerDay: { raw: 8 } }}
                    onNotifyOutputChanged={outputs => onChange(outputs.value)} />
            </FormUi.Cell>
            <FormUi.Cell id="calendar-days" label="In 24-hour days">
                <Duration
                    context={context}
                    parameters={{ value: { raw: minutes } }}
                    onNotifyOutputChanged={outputs => onChange(outputs.value)} />
            </FormUi.Cell>
            <FormUi.Cell id="minutes" label="Minutes you get">
                <Decimal context={readOnlyContext} parameters={{ value: { raw: minutes, type: 'Whole.None' } }} />
            </FormUi.Cell>
        </FormUi.Section>
    </Stack>
}
