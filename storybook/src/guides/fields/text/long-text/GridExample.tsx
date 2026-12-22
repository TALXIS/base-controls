import React from 'react'
import { Text } from '@fluentui/react'
import { Form, TextField, usePcfContext } from '@talxis/frontend'

const GridExample = () => {
    const context = usePcfContext()
    const [contact, setContact] = React.useState<string | null>('Marek Dvořák, the porter')
    const [notes, setNotes] = React.useState<string | null>(null)
    const instructions = notes?.split('\n').filter(line => line.trim()) ?? []
    return <Form.Ui.Section label='Shipment SH-1042, Brno to Vienna' cellLabelPosition='Top'>
        <Form.Ui.Cell id='contact' label='Contact on site'>
            <TextField
                context={context}
                parameters={{ value: { raw: contact } }}
                onNotifyOutputChanged={outputs => setContact(outputs.value || null)} />
        </Form.Ui.Cell>
        <Form.Ui.Cell id='notes' label='Delivery notes'>
            <TextField
                context={context}
                parameters={{ value: { raw: notes, type: 'Multiple' }, Placeholder: { raw: 'One instruction a line, such as where to park' } }}
                onNotifyOutputChanged={outputs => setNotes(outputs.value || null)}
                onOverrideComponentProps={props => ({ ...props, rows: 4 })} />
        </Form.Ui.Cell>
        <Form.Ui.Cell id='slip' label='What the driver reads'>
            {instructions.length === 0 && <Text>No instructions yet.</Text>}
            {instructions.map((line, index) => <Text key={index}>{index + 1}. {line}</Text>)}
        </Form.Ui.Cell>
    </Form.Ui.Section>
}
