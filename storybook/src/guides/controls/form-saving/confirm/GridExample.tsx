import React from 'react'
import { Form } from '@talxis/base-controls'
import { quote } from './quote'
import { DiscountCheck } from './DiscountCheck'

const GridExample = () => <Form.Root onLoad={async () => ({ record: quote })}>
    <Form.Ribbon />
    <DiscountCheck />
    <Form.Section label='Quote' layout={{ lg: 1 }}>
        <Form.Field name='name'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
        <Form.Field name='amount'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
        <Form.Field name='discount'><Form.Cell id='discount'><Form.Control /></Form.Cell></Form.Field>
    </Form.Section>
</Form.Root>
