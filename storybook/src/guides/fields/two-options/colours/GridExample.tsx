import React from 'react'
import { Stack } from '@fluentui/react'
import { FormUi, TwoOptions, usePcfContext } from '@talxis/base-controls'

const STORES = [
    { id: 'harbour', name: 'Harbour Street, Brighton' },
    { id: 'market', name: 'Old Market, Bristol' },
    { id: 'castle', name: 'Castle Arcade, Cardiff' },
]

const GridExample = () => {
    const context = usePcfContext()
    const [open, setOpen] = React.useState<Record<string, boolean>>({ harbour: true, market: true, castle: false })
    return <Stack styles={{ root: { maxWidth: 420 } }}>
        <FormUi.Section label='Stores today' layout={{ lg: 1 }}>
            {STORES.map(store => <FormUi.Cell key={store.id} id={store.id} label={store.name}>
                <TwoOptions
                    context={context}
                    parameters={{
                        value: { raw: open[store.id], attributes: { Options: [{ Value: 0, Label: 'Closed', Color: '#d13438' }, { Value: 1, Label: 'Open', Color: '#107c10' }] } },
                        EnableOptionSetColors: { raw: true },
                    }}
                    onNotifyOutputChanged={outputs => setOpen({ ...open, [store.id]: !!outputs.value })} />
            </FormUi.Cell>)}
        </FormUi.Section>
    </Stack>
}
