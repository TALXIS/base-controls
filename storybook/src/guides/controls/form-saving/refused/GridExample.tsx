import React from 'react'
import { Form } from '@talxis/frontend'
import { account } from './account'

const GridExample = () => <Form.Root onLoad={async () => ({ record: account })}>
    <Form.Ribbon />
    <Form.Notifications />
    <Form.Section label='Account' layout={{ lg: 1 }}>
        <Form.Field name='name'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
        <Form.Field name='creditlimit'><Form.Cell id='creditlimit'><Form.Control /></Form.Cell></Form.Field>
        <Form.Field name='description'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
    </Form.Section>
</Form.Root>
