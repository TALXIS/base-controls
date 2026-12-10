import React from 'react'
import { Form } from '@talxis/base-controls'
import { Toggle } from '@fluentui/react'
import { invoice } from './invoice'

const GridExample = () => {
    const [isSent, setIsSent] = React.useState(false)

    return <div>
        <Toggle label='Sent to the customer' inlineLabel checked={isSent} onChange={(_, checked) => setIsSent(!!checked)} />
        <Form.Root onLoad={async () => ({ record: invoice })}>
            <Form.Section label='Invoice' layout={{ lg: 1 }}>
                <Form.Field name='invoicenumber'><Form.Cell><Form.Control disabled /></Form.Cell></Form.Field>
                <Form.Field name='customer'><Form.Cell><Form.Control disabled={isSent} /></Form.Cell></Form.Field>
                <Form.Field name='amount'><Form.Cell id='amount'><Form.Control disabled={isSent} /></Form.Cell></Form.Field>
                <Form.Field name='paymentterms'><Form.Cell><Form.Control disabled={isSent} /></Form.Cell></Form.Field>
                <Form.Field name='duedate'><Form.Cell><Form.Control disabled={isSent} /></Form.Cell></Form.Field>
            </Form.Section>
        </Form.Root>
    </div>
}
