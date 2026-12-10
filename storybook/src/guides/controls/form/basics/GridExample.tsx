import React from 'react'
import { Form } from '@talxis/base-controls'
import { Text } from '@fluentui/react'
import { account } from './account'

const GridExample = () => {
    const [lastChange, setLastChange] = React.useState('nothing yet')

    return <div>
        <Form.Root
            onLoad={async () => ({ record: account })}
            onFieldValueChanged={name => setLastChange(name)}>
            <Form.Ribbon />
            <Form.Section label='Account' layout={{ lg: 2 }}>
                <Form.Field name='name'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
                <Form.Field name='telephone1'><Form.Cell id='phone'><Form.Control /></Form.Cell></Form.Field>
                <Form.Field name='emailaddress1'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
                <Form.Field name='creditlimit'><Form.Cell id='creditlimit'><Form.Control /></Form.Cell></Form.Field>
                <Form.Field name='customersince'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
                <Form.Field name='description'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
            </Form.Section>
        </Form.Root>
        <Text block styles={{ root: { marginTop: 12 } }}>Last changed field: {lastChange}</Text>
    </div>
}
