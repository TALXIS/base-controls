import React from 'react'
import { Stack } from '@fluentui/react'
import { FormUi, TextField, usePcfContext } from '@talxis/base-controls'

const GridExample = () => {
    const context = usePcfContext()
    const [notes, setNotes] = React.useState<string | null>('Ring the bell at the back entrance.\nThe porter signs for parcels before 9 am.\nFragile: glassware inside.')
    return <Stack styles={{ root: { maxWidth: 520 } }}>
        <FormUi.Section label="Shipment SH-1042, Brno to Vienna">
            <FormUi.Cell id="notes" label="Delivery notes">
                <TextField
                    context={context}
                    parameters={{ value: { raw: notes, type: 'Multiple' } }}
                    onNotifyOutputChanged={outputs => setNotes(outputs.value || null)}
                    onOverrideComponentProps={props => ({ ...props, rows: 4 })} />
            </FormUi.Cell>
        </FormUi.Section>
    </Stack>
}
