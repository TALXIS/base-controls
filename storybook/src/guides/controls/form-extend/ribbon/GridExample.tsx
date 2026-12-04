import React from 'react'
import { Form } from '@talxis/base-controls'
import { account } from './account'
import { AccountRibbon } from './AccountRibbon'

const GridExample = () => <Form.Root onLoad={async () => ({ record: account })}>
    <Form.Ribbon components={{ onRender: props => <AccountRibbon {...props} /> }} />
    <Form.Section label='Account' layout={{ lg: 2 }}>
        <Form.Field name='name'><Form.Cell id='name'><Form.Control /></Form.Cell></Form.Field>
        <Form.Field name='industrycode'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
        <Form.Field name='telephone1'><Form.Cell id='phone'><Form.Control /></Form.Cell></Form.Field>
        <Form.Field name='websiteurl'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
    </Form.Section>
</Form.Root>
