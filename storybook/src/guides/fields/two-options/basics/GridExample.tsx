import React from 'react'
import { Stack } from '@fluentui/react'
import { Form, TextField, TwoOptions, usePcfContext } from '@talxis/base-controls'

const CHANNELS = [
    { key: 'email', name: 'Email' },
    { key: 'sms', name: 'Text messages' },
    { key: 'push', name: 'App alerts' },
]

const GridExample = () => {
    const context = usePcfContext()
    const [channels, setChannels] = React.useState<Record<string, boolean>>({ email: true, sms: false, push: true })
    const readOnlyContext = { ...context, mode: { ...context.mode, isControlDisabled: true } }
    const reachedBy = CHANNELS.filter(channel => channels[channel.key]).map(channel => channel.name).join(', ')
    return <Stack styles={{ root: { maxWidth: 420 } }}>
        <Form.Ui.Section label='Notifications' layout={{ lg: 1 }}>
            {CHANNELS.map(channel => <Form.Ui.Cell key={channel.key} id={channel.key} label={channel.name}>
                <TwoOptions
                    context={context}
                    parameters={{ value: { raw: channels[channel.key], attributes: { Options: [{ Value: 0, Label: 'Off', Color: '' }, { Value: 1, Label: 'On', Color: '' }] } } }}
                    onNotifyOutputChanged={outputs => setChannels({ ...channels, [channel.key]: !!outputs.value })} />
            </Form.Ui.Cell>)}
            <Form.Ui.Cell id='reached-by' label='Reaches you by'>
                <TextField context={readOnlyContext} parameters={{ value: { raw: reachedBy || null, type: 'SingleLine.Text' } }} />
            </Form.Ui.Cell>
        </Form.Ui.Section>
    </Stack>
}
