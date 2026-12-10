import React from 'react'
import { App, CZECH_LABELS, Form } from '@talxis/base-controls'
import { customer } from './customer'

const FIELDS = ['name', 'telephone', 'branches', 'customersince', 'ordertime', 'isactive']

const GridExample = () => <App userSettings={{ lcid: 1029, formatInfoCultureName: 'cs-CZ' }} labels={{ labels: CZECH_LABELS }}>
    <Form.Root onLoad={async () => ({ record: customer })}>
        <Form.Ribbon />
        <Form.Section label='Zákazník' layout={{ lg: 2 }}>
            {FIELDS.map(name => <Form.Field key={name} name={name}><Form.Cell><Form.Control /></Form.Cell></Form.Field>)}
        </Form.Section>
    </Form.Root>
</App>
