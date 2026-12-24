import React from 'react'
import { Link, Text } from '@fluentui/react'
import { Form, TextField, usePcfContext } from '@talxis/frontend'

const MAX_LENGTH = 60
const SHOP = 'fourthcoffee.example/'

const GridExample = () => {
    const context = usePcfContext()
    const [title, setTitle] = React.useState<string | null>('Coffee beans')
    const [address, setAddress] = React.useState<string | null>('beans')
    return <Form.Ui.Section label='Shop page' cellLabelPosition='Top'>
        <Form.Ui.Cell id='title' label='Page title'>
            <TextField
                context={context}
                parameters={{ value: { raw: title } }}
                onNotifyOutputChanged={outputs => setTitle(outputs.value || null)}
                onOverrideComponentProps={props => ({ ...props, maxLength: MAX_LENGTH, suffix: `${props.value?.length ?? 0} / ${MAX_LENGTH}` })} />
        </Form.Ui.Cell>
        <Form.Ui.Cell id='address' label='Web address'>
            <TextField
                context={context}
                parameters={{ value: { raw: address } }}
                onNotifyOutputChanged={outputs => setAddress(outputs.value || null)}
                onOverrideComponentProps={props => ({ ...props, prefix: SHOP })} />
        </Form.Ui.Cell>
        <Form.Ui.Cell id='result' label='In the search results'>
            <Link>{title}</Link>
            <Text>{SHOP}{address}</Text>
        </Form.Ui.Cell>
    </Form.Ui.Section>
}
