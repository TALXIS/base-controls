import React from 'react'
import { Form } from '@talxis/frontend'
import { account } from './account'

const GridExample = () => <Form.Root onLoad={async () => ({ record: account })}>
    <Form.Ribbon />
    <Form.Section label='Account' layout={{ lg: 2 }}>
        <Form.Field name='name'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
        <Form.Field name='industrycode'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
        <Form.Field name='telephone1'><Form.Cell id='phone'><Form.Control /></Form.Cell></Form.Field>
        <Form.Field name='interests'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
        <Form.Field name='websiteurl'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
        <Form.Field name='creditlimit'><Form.Cell id='creditlimit'><Form.Control /></Form.Cell></Form.Field>
        <Form.Field name='customersince'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
        <Form.Field name='iskey'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
        <Form.Field name='description'><Form.Cell colspan={2}><Form.Control /></Form.Cell></Form.Field>
    </Form.Section>
</Form.Root>
