import React from 'react'
import { Form } from '@talxis/base-controls'
import { account } from './account'

const GridExample = () => {
    const [tab, setTab] = React.useState('summary')

    return <Form.Root onLoad={async () => ({ record: account })}>
        <Form.Tabs expandedTab={tab} onTabChange={setTab}>
            <Form.Tab id='summary' label='Summary'>
                <Form.Column>
                    <Form.Section label='Contact' layout={{ lg: 1 }}>
                        <Form.Field name='name'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
                        <Form.Field name='telephone1'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
                        <Form.Field name='emailaddress1'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
                    </Form.Section>
                </Form.Column>
                <Form.Column>
                    <Form.Section label='Company' layout={{ lg: 1 }}>
                        <Form.Field name='industrycode'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
                        <Form.Field name='numberofemployees'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
                        <Form.Field name='revenue'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
                    </Form.Section>
                </Form.Column>
            </Form.Tab>
            <Form.Tab id='address' label='Address'>
                <Form.Column>
                    <Form.Section label='Head office' layout={{ lg: 2 }} cellLabelPosition='Top'>
                        <Form.Field name='address1_line1'><Form.Cell id='street' colspan={2}><Form.Control /></Form.Cell></Form.Field>
                        <Form.Field name='address1_postalcode'><Form.Cell id='postalcode'><Form.Control /></Form.Cell></Form.Field>
                        <Form.Field name='address1_city'><Form.Cell id='city'><Form.Control /></Form.Cell></Form.Field>
                        <Form.Field name='address1_country'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
                    </Form.Section>
                </Form.Column>
            </Form.Tab>
        </Form.Tabs>
    </Form.Root>
}
