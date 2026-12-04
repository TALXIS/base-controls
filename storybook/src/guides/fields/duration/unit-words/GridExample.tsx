import React from 'react'
import { Stack } from '@fluentui/react'
import { Duration, DURATION_LABELS, FormUi, LabelsProvider, translateLabels, usePcfContext } from '@talxis/base-controls'

const SHORT_UNITS = translateLabels(DURATION_LABELS, {
    'duration.minuteWords': 'm, min, mins, minute, minutes',
    'duration.hourWords': 'h, hr, hrs, hour, hours',
    'duration.dayWords': 'd, day, days',
})

const GridExample = () => {
    const context = usePcfContext()
    const [flight, setFlight] = React.useState<number | null>(150)
    const [train, setTrain] = React.useState<number | null>(45)
    return <LabelsProvider labels={SHORT_UNITS}>
        <Stack styles={{ root: { maxWidth: 480 } }}>
            <FormUi.Section label="Trip to Lisbon">
                <FormUi.Cell id="flight" label="Flight">
                    <Duration
                        context={context}
                        parameters={{ value: { raw: flight } }}
                        onNotifyOutputChanged={outputs => setFlight(typeof outputs.value === 'number' ? outputs.value : null)} />
                </FormUi.Cell>
                <FormUi.Cell id="train" label="Train to the hotel">
                    <Duration
                        context={context}
                        parameters={{ value: { raw: train } }}
                        onNotifyOutputChanged={outputs => setTrain(typeof outputs.value === 'number' ? outputs.value : null)} />
                </FormUi.Cell>
            </FormUi.Section>
        </Stack>
    </LabelsProvider>
}
