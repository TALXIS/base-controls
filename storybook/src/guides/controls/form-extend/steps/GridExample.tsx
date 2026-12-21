import React from 'react'
import { Form } from '@talxis/base-controls'
import { account } from './account'
import { StepTabs } from './StepTabs'

const GridExample = () => {
    const [tab, setTab] = React.useState('company')

    return <Form.Root onLoad={async () => ({ record: account })}>
        <Form.Ribbon />
        <Form.Notifications />
        <Form.Tabs expandedTab={tab} onTabChange={setTab} components={{ onRender: props => <StepTabs {...props} /> }}>
            <Form.Tab id='company' label='Company'>
                <Form.Column>
                    <Form.Section label='Company' layout={{ lg: 1 }}>
                        <Form.Field name='name'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
                        <Form.Field name='websiteurl'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
                    </Form.Section>
                </Form.Column>
            </Form.Tab>
            <Form.Tab id='contact' label='Contact'>
                <Form.Column>
                    <Form.Section label='Main contact' layout={{ lg: 1 }}>
                        <Form.Field name='contactname'><Form.Cell id='contactname'><Form.Control /></Form.Cell></Form.Field>
                        <Form.Field name='emailaddress1'><Form.Cell id='email'><Form.Control /></Form.Cell></Form.Field>
                    </Form.Section>
                </Form.Column>
            </Form.Tab>
            <Form.Tab id='billing' label='Billing'>
                <Form.Column>
                    <Form.Section label='Billing' layout={{ lg: 1 }}>
                        <Form.Field name='paymentterms'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
                        <Form.Field name='creditlimit'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
                    </Form.Section>
                </Form.Column>
            </Form.Tab>
        </Form.Tabs>
    </Form.Root>
}
