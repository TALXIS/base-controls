import React from 'react'
import { Form } from '@talxis/base-controls'
import { account } from './account'
import { AccountRibbon } from './AccountRibbon'

//a section puts all its cells in one row unless told otherwise
const STACKED = { lg: 1 }

const MESSAGES = [{ text: 'Key account: the contract renews on 31 March.', level: 'INFO' as const }]

const validatePhone = (phone: string | null) => phone && !phone.startsWith('+')
    ? { error: true, errorMessage: 'Start with the country code, such as +420.' }
    : null

//waits like a server, so the skeleton shows
const loadAccount = async () => {
    await new Promise(resolve => setTimeout(resolve, 600))
    return { record: account }
}

export const GridExample = () => {
    //your state holds the open tab and the phone check
    const [tab, setTab] = React.useState('general')
    const [phoneValidation, setPhoneValidation] = React.useState(validatePhone(account.getValue('telephone1')))

    const onFieldValueChanged = (name: string, value: string | null) => {
        if (name === 'telephone1') {
            setPhoneValidation(validatePhone(value))
        }
    }

    return <Form.Root onLoad={loadAccount} onFieldValueChanged={onFieldValueChanged}>
        <Form.Ribbon components={{ onRender: props => <AccountRibbon {...props} /> }} />
        {/* your messages, then what stopped the last save */}
        <Form.Notifications messages={MESSAGES} />
        <Form.Tabs expandedTab={tab} onTabChange={setTab}>
            <Form.Tab id='general' label='General'>
                <Form.Column>
                    <Form.Section label='Contact' layout={STACKED}>
                        {/* binds to the column of that name */}
                        <Form.Field name='name'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
                        <Form.Field name='accountnumber'><Form.Cell><Form.Control disabled /></Form.Cell></Form.Field>
                        <Form.Field name='telephone1' validation={phoneValidation}><Form.Cell id='telephone1'><Form.Control /></Form.Cell></Form.Field>
                        <Form.Field name='emailaddress1'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
                        <Form.Field name='websiteurl'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
                    </Form.Section>
                    <Form.Section label='Address' layout={STACKED}>
                        <Form.Field name='address1_line1'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
                        <Form.Field name='address1_city'><Form.Cell id='address1_city'><Form.Control /></Form.Cell></Form.Field>
                        <Form.Field name='address1_postalcode'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
                        <Form.Field name='address1_country'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
                    </Form.Section>
                </Form.Column>
                <Form.Column>
                    <Form.Section label='Company' layout={STACKED}>
                        <Form.Field name='industrycode'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
                        <Form.Field name='relationship'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
                        <Form.Field name='numberofemployees'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
                        <Form.Field name='revenue'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
                        <Form.Field name='customersince'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
                    </Form.Section>
                    <Form.Section label='Credit' layout={STACKED}>
                        <Form.Field name='creditlimit'><Form.Cell id='creditlimit'><Form.Control /></Form.Cell></Form.Field>
                        <Form.Field name='paymentterms'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
                    </Form.Section>
                </Form.Column>
            </Form.Tab>
            <Form.Tab id='preferences' label='Preferences'>
                <Form.Column>
                    <Form.Section label='Contact preferences' layout={STACKED}>
                        {/* 3 is Recommended: a blue mark that never stops a save */}
                        <Form.Field name='preferredcontactmethod' requiredLevel={3}><Form.Cell><Form.Control /></Form.Cell></Form.Field>
                        <Form.Field name='donotbulkemail'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
                    </Form.Section>
                    <Form.Section label='About' layout={STACKED}>
                        <Form.Field name='description'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
                    </Form.Section>
                </Form.Column>
            </Form.Tab>
        </Form.Tabs>
    </Form.Root>
}
