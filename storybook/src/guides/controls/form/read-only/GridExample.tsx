import React from 'react'
import { Form } from '@talxis/base-controls'
import { Toggle } from '@fluentui/react'
import { account } from './account'

const GridExample = () => {
    const [isLocked, setIsLocked] = React.useState(false)

    return <div>
        <Toggle label='Lock the whole form' inlineLabel checked={isLocked} onChange={(_, checked) => setIsLocked(!!checked)} />
        <Form.Root onLoad={async () => ({ record: account })}>
            <Form.Section label='Account' layout={{ lg: 1 }}>
                <Form.Field name='accountnumber'><Form.Cell><Form.Control disabled /></Form.Cell></Form.Field>
                <Form.Field name='name'><Form.Cell><Form.Control disabled={isLocked} /></Form.Cell></Form.Field>
                <Form.Field name='creditlimit'><Form.Cell><Form.Control disabled={isLocked} /></Form.Cell></Form.Field>
                <Form.Field name='paymentterms'><Form.Cell><Form.Control disabled={isLocked} /></Form.Cell></Form.Field>
                <Form.Field name='customersince'><Form.Cell><Form.Control disabled={isLocked} /></Form.Cell></Form.Field>
            </Form.Section>
        </Form.Root>
    </div>
}
