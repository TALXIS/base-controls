import React from 'react'
import { Form } from '@talxis/base-controls'
import { account } from './account'
import { AccountMessages } from './AccountMessages'

const GridExample = () => <Form.Root onLoad={async () => ({ record: account })}>
    <Form.Ribbon />
    <AccountMessages />
    <Form.Section label='Credit' layout={{ lg: 1 }}>
        <Form.Field name='name'><Form.Cell id='name'><Form.Control /></Form.Cell></Form.Field>
        <Form.Field name='creditlimit'><Form.Cell id='creditlimit'><Form.Control /></Form.Cell></Form.Field>
        <Form.Field name='openbalance'><Form.Cell><Form.Control disabled /></Form.Cell></Form.Field>
        <Form.Field name='creditonhold'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
    </Form.Section>
</Form.Root>
