import React from 'react'
import dayjs from 'dayjs'
import { Stack } from '@fluentui/react'
import { Form, DateTime, Duration, usePcfContext } from '@talxis/base-controls'

const getEndError = (start: Date | null, end: Date | null) => {
    if (!end) {
        return 'Enter the day the phase ends.'
    }
    if (start && end < start) {
        return 'The phase cannot end before it starts.'
    }
    return undefined
}

const GridExample = () => {
    const context = usePcfContext()
    const readOnlyContext = { ...context, mode: { ...context.mode, isControlDisabled: true } }
    const [start, setStart] = React.useState<Date | null>(new Date(2026, 2, 2))
    const [end, setEnd] = React.useState<Date | null>(new Date(2026, 1, 20))
    const error = getEndError(start, end)
    const days = error ? null : dayjs(end).diff(start, 'day') + 1
    return <Stack styles={{ root: { maxWidth: 480 } }}>
        <Form.Ui.Section label="Fit-out phase">
            <Form.Ui.Cell id="start" label="Start">
                <DateTime
                    context={context}
                    parameters={{ value: { raw: start, attributes: { Format: 'DateOnly', Behavior: 2 } } }}
                    onNotifyOutputChanged={outputs => setStart(outputs.value instanceof Date ? outputs.value : null)} />
            </Form.Ui.Cell>
            <Form.Ui.Cell id="end" label="End">
                <DateTime
                    context={context}
                    parameters={{
                        value: { raw: end, attributes: { Format: 'DateOnly', Behavior: 2 }, error: !!error, errorMessage: error },
                        ShowErrorMessage: { raw: true },
                    }}
                    onNotifyOutputChanged={outputs => setEnd(outputs.value instanceof Date ? outputs.value : null)} />
            </Form.Ui.Cell>
            <Form.Ui.Cell id="length" label="Length">
                <Duration context={readOnlyContext} parameters={{ value: { raw: days === null ? null : days * 24 * 60 } }} />
            </Form.Ui.Cell>
        </Form.Ui.Section>
    </Stack>
}
