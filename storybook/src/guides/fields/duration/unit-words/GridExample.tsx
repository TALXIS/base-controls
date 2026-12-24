import React from 'react'
import { Form, Duration, DURATION_LABELS, LabelsProvider, translateLabels, usePcfContext } from '@talxis/frontend'

const SHORT_UNITS = translateLabels(DURATION_LABELS, {
    'duration.minuteWords': 'm, min, mins, minute, minutes',
    'duration.hourWords': 'h, hr, hrs, hour, hours',
    'duration.dayWords': 'd, day, days',
})

const GridExample = () => {
    const context = usePcfContext()
    const readOnlyContext = { ...context, mode: { ...context.mode, isControlDisabled: true } }
    const [flight, setFlight] = React.useState<number | null>(150)
    const [train, setTrain] = React.useState<number | null>(45)
    return <LabelsProvider labels={SHORT_UNITS}>
        <Form.Ui.Section label="Trip to Lisbon" cellLabelPosition="Top">
            <Form.Ui.Cell id="flight" label="Flight">
                <Duration
                    context={context}
                    parameters={{ value: { raw: flight } }}
                    onNotifyOutputChanged={outputs => setFlight(typeof outputs.value === 'number' ? outputs.value : null)} />
            </Form.Ui.Cell>
            <Form.Ui.Cell id="train" label="Train to the hotel">
                <Duration
                    context={context}
                    parameters={{ value: { raw: train } }}
                    onNotifyOutputChanged={outputs => setTrain(typeof outputs.value === 'number' ? outputs.value : null)} />
            </Form.Ui.Cell>
            <Form.Ui.Cell id="total" label="On the way">
                <Duration context={readOnlyContext} parameters={{ value: { raw: (flight ?? 0) + (train ?? 0) } }} />
            </Form.Ui.Cell>
        </Form.Ui.Section>
    </LabelsProvider>
}
