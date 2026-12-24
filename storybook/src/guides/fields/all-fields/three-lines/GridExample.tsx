import React from 'react'
import { Text } from '@fluentui/react'
import { DateTime, Decimal, Duration, Form, usePcfContext } from '@talxis/frontend'

const YourCodeGets = (props: { value: string }) => <Text styles={{ root: { marginTop: 8 } }}>Your code gets <strong>{props.value}</strong></Text>

const GridExample = () => {
    const context = usePcfContext()
    const [weight, setWeight] = React.useState<number | null>(1250.5)
    const [day, setDay] = React.useState<Date | null>(new Date())
    const [minutes, setMinutes] = React.useState<number | null>(90)
    return <Form.Ui.Section label='Delivery from Fabrikam Roasters' cellLabelPosition='Top'>
        <Form.Ui.Cell id='weight' label='Weight (kg)'>
            <Decimal
                context={context}
                parameters={{ value: { raw: weight, type: 'Decimal', attributes: { Precision: 2 } } }}
                onNotifyOutputChanged={outputs => setWeight(outputs.value ?? null)} />
            <YourCodeGets value={`${weight}`} />
        </Form.Ui.Cell>
        <Form.Ui.Cell id='day' label='Arrives on'>
            <DateTime
                context={context}
                parameters={{ value: { raw: day, attributes: { Format: 'DateOnly', Behavior: 2 } } }}
                onNotifyOutputChanged={outputs => setDay(outputs.value ?? null)} />
            <YourCodeGets value={day instanceof Date ? `Date: ${day.toDateString()}` : `${day}`} />
        </Form.Ui.Cell>
        <Form.Ui.Cell id='minutes' label='Unloading time'>
            <Duration
                context={context}
                parameters={{ value: { raw: minutes } }}
                onNotifyOutputChanged={outputs => setMinutes(outputs.value ?? null)} />
            <YourCodeGets value={`${minutes}`} />
        </Form.Ui.Cell>
    </Form.Ui.Section>
}
