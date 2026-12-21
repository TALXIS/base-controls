import React from 'react'
import { Stack, Text } from '@fluentui/react'
import { Form, Duration, usePcfContext } from '@talxis/base-controls'

const SLOT_LENGTHS = [15, 30, 45, 60, 90, 120]
const STARTS_AT = 9 * 60

const formatTime = (minutes: number) => `${Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, '0')}`
const toMinutes = (value: unknown) => typeof value === 'number' ? value : null

const GridExample = () => {
    const context = usePcfContext()
    const [treatment, setTreatment] = React.useState<number | null>(30)
    const [exercises, setExercises] = React.useState<number | null>(15)
    const endsAt = STARTS_AT + (treatment ?? 0) + (exercises ?? 0)
    return <Stack styles={{ root: { maxWidth: 480 } }}>
        <Form.Ui.Section label="Physiotherapy with Dr. Eva Horáková">
            <Form.Ui.Cell id="treatment" label="Treatment">
                <Duration
                    context={context}
                    parameters={{ value: { raw: treatment }, DurationOptions: { raw: JSON.stringify(SLOT_LENGTHS) } }}
                    onNotifyOutputChanged={outputs => setTreatment(toMinutes(outputs.value))} />
            </Form.Ui.Cell>
            <Form.Ui.Cell id="exercises" label="Exercises">
                <Duration
                    context={context}
                    parameters={{ value: { raw: exercises }, DurationOptions: { raw: JSON.stringify(SLOT_LENGTHS) } }}
                    onNotifyOutputChanged={outputs => setExercises(toMinutes(outputs.value))} />
            </Form.Ui.Cell>
            <Form.Ui.Cell id="time" label="Visit">
                <Text>{formatTime(STARTS_AT)} to {formatTime(endsAt)}</Text>
            </Form.Ui.Cell>
        </Form.Ui.Section>
    </Stack>
}
