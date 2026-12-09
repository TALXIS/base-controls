import React from 'react'
import { Stack } from '@fluentui/react'
import { Form, Duration, usePcfContext } from '@talxis/base-controls'
import { AGENDA, IAgendaItem } from './agenda'

const GridExample = () => {
    const context = usePcfContext()
    const readOnlyContext = { ...context, mode: { ...context.mode, isControlDisabled: true } }
    const [agenda, setAgenda] = React.useState<IAgendaItem[]>(AGENDA)
    const total = agenda.reduce((sum, item) => sum + (item.minutes ?? 0), 0)
    const setMinutes = (id: string, minutes: number | null) => setAgenda(current => current.map(item => item.id === id ? { ...item, minutes } : item))
    return <Stack styles={{ root: { maxWidth: 480 } }}>
        <Form.Ui.Section label="Launch workshop agenda" labelWidth={160}>
            {agenda.map(item => <Form.Ui.Cell key={item.id} id={item.id} label={item.topic}>
                <Duration
                    context={context}
                    parameters={{ value: { raw: item.minutes } }}
                    onNotifyOutputChanged={outputs => setMinutes(item.id, typeof outputs.value === 'number' ? outputs.value : null)} />
            </Form.Ui.Cell>)}
            <Form.Ui.Cell id="total" label="Total">
                <Duration context={readOnlyContext} parameters={{ value: { raw: total } }} />
            </Form.Ui.Cell>
        </Form.Ui.Section>
    </Stack>
}
