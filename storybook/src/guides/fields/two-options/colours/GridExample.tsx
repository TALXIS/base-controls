import React from 'react'
import { Form, TwoOptions, usePcfContext } from '@talxis/frontend'

const STORES = [
    { id: 'brighton', name: 'Brighton' },
    { id: 'bristol', name: 'Bristol' },
    { id: 'cardiff', name: 'Cardiff' },
]

const GridExample = () => {
    const context = usePcfContext()
    const [open, setOpen] = React.useState<Record<string, boolean>>({ brighton: true, bristol: true, cardiff: false })
    return <Form.Ui.Section label='Stores today' cellLabelPosition='Top'>
        {STORES.map(store => <Form.Ui.Cell key={store.id} id={store.id} label={store.name}>
            <TwoOptions
                context={context}
                parameters={{
                    value: { raw: open[store.id], attributes: { Options: [{ Value: 0, Label: 'Closed', Color: '#d13438' }, { Value: 1, Label: 'Open', Color: '#107c10' }] } },
                    EnableOptionSetColors: { raw: true },
                }}
                onNotifyOutputChanged={outputs => setOpen(current => ({ ...current, [store.id]: !!outputs.value }))} />
        </Form.Ui.Cell>)}
    </Form.Ui.Section>
}
