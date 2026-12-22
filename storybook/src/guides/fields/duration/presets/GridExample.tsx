import React from 'react'
import { Stack, Text } from '@fluentui/react'
import { Form, Duration, TextField, usePcfContext } from '@talxis/frontend'

const SLOT_LENGTHS = [15, 30, 45, 60, 90]
const STARTS_AT = 9 * 60

const formatTime = (minutes: number) => `${Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, '0')}`

const GridExample = () => {
    const context = usePcfContext()
    const [patient, setPatient] = React.useState<string | null>('Diego Siciliani')
    const [treatment, setTreatment] = React.useState<number | null>(30)
    return <Form.Ui.Section label="Physiotherapy with Dr. Eva Horáková" cellLabelPosition="Top">
        <Form.Ui.Cell id="patient" label="Patient">
            <TextField
                context={context}
                parameters={{ value: { raw: patient } }}
                onNotifyOutputChanged={outputs => setPatient(outputs.value || null)} />
        </Form.Ui.Cell>
        <Form.Ui.Cell id="treatment" label="Treatment">
            <Duration
                context={context}
                parameters={{ value: { raw: treatment }, DurationOptions: { raw: JSON.stringify(SLOT_LENGTHS) } }}
                onNotifyOutputChanged={outputs => setTreatment(typeof outputs.value === 'number' ? outputs.value : null)}
                onOverrideComponentProps={props => ({
                    ...props,
                    onRenderOption: (option, defaultRender) => <Stack horizontal tokens={{ childrenGap: 8 }}>
                        {defaultRender?.(option)}
                        <Text>until {formatTime(STARTS_AT + Number(option?.key))}</Text>
                    </Stack>,
                })} />
        </Form.Ui.Cell>
        <Form.Ui.Cell id="time" label="Visit">
            <Text>{formatTime(STARTS_AT)} to {formatTime(STARTS_AT + (treatment ?? 0))}</Text>
        </Form.Ui.Cell>
    </Form.Ui.Section>
}
