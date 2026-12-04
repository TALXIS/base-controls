import React from 'react'
import { Stack, Text } from '@fluentui/react'
import { FormUi, TextField, usePcfContext } from '@talxis/base-controls'

const GridExample = () => {
    const context = usePcfContext()
    const [notes, setNotes] = React.useState<string | null>('Ring the bell at the back entrance.\nFragile: glassware inside.')
    const [contact, setContact] = React.useState<string | null>('Marek Dvořák, the porter')
    return <Stack styles={{ root: { maxWidth: 520 } }}>
        <FormUi.Section label="Shipment SH-1042, Brno to Vienna" layout={{ lg: 1 }}>
            <FormUi.Cell id="notes" label="Delivery notes">
                <TextField
                    context={context}
                    parameters={{ value: { raw: notes, type: 'Multiple' } }}
                    onNotifyOutputChanged={outputs => setNotes(outputs.value || null)}
                    onOverrideComponentProps={props => ({ ...props, rows: 4 })} />
            </FormUi.Cell>
            <FormUi.Cell id="contact" label="Contact on site">
                <TextField
                    context={context}
                    parameters={{ value: { raw: contact } }}
                    onNotifyOutputChanged={outputs => setContact(outputs.value || null)} />
            </FormUi.Cell>
            <FormUi.Cell id="slip" label="Driver's slip">
                <Stack>
                    {(notes ?? '').split('\n').map((line, index) => <Text key={index}>{index + 1}. {line}</Text>)}
                </Stack>
            </FormUi.Cell>
        </FormUi.Section>
    </Stack>
}
