import React from 'react'
import { Form, TextField, TwoOptions, usePcfContext } from '@talxis/frontend'

const CHANNELS = [
    { key: 'email', name: 'Email' },
    { key: 'sms', name: 'Text messages' },
    { key: 'push', name: 'App alerts' },
]

const GridExample = () => {
    const context = usePcfContext()
    const readOnlyContext = { ...context, mode: { ...context.mode, isControlDisabled: true } }
    const [channels, setChannels] = React.useState<Record<string, boolean>>({ email: true, sms: false, push: true })
    const reachedBy = CHANNELS.filter(channel => channels[channel.key]).map(channel => channel.name).join(', ')
    return <Form.Ui.Section label='Notifications for Lena Novák' cellLabelPosition='Top' layout={{ lg: 4 }}>
        {CHANNELS.map(channel => <Form.Ui.Cell key={channel.key} id={channel.key} label={channel.name}>
            <TwoOptions
                context={context}
                parameters={{ value: { raw: channels[channel.key], attributes: { Options: [{ Value: 0, Label: 'Off', Color: '' }, { Value: 1, Label: 'On', Color: '' }] } } }}
                onNotifyOutputChanged={outputs => setChannels(current => ({ ...current, [channel.key]: !!outputs.value }))} />
        </Form.Ui.Cell>)}
        <Form.Ui.Cell id='reached-by' label='We reach her by'>
            <TextField context={readOnlyContext} parameters={{ value: { raw: reachedBy || null } }} />
        </Form.Ui.Cell>
    </Form.Ui.Section>
}
