import React from 'react'
import { Form } from '@talxis/base-controls'
import { contact } from './contact'

const validateMobile = (mobile: string | null) => mobile && !mobile.startsWith('+')
    ? { error: true, errorMessage: 'Start with the country code, such as +420.' }
    : null

const GridExample = () => {
    const [mobileValidation, setMobileValidation] = React.useState(validateMobile(contact.getValue('mobilephone')))

    const onFieldValueChanged = (name: string, value: string | null) => {
        if (name === 'mobilephone') {
            setMobileValidation(validateMobile(value))
        }
    }

    return <Form.Root onLoad={async () => ({ record: contact })} onFieldValueChanged={onFieldValueChanged}>
        <Form.Ribbon />
        <Form.Notifications />
        <Form.Section label='Contact' layout={{ lg: 1 }}>
            <Form.Field name='fullname'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
            <Form.Field name='emailaddress1'><Form.Cell id='email'><Form.Control /></Form.Cell></Form.Field>
            <Form.Field name='mobilephone' validation={mobileValidation}><Form.Cell id='mobilephone'><Form.Control /></Form.Cell></Form.Field>
            {/* 3 is Recommended: a blue mark that never stops a save */}
            <Form.Field name='jobtitle' requiredLevel={3}><Form.Cell><Form.Control /></Form.Cell></Form.Field>
            <Form.Field name='postalcode'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
        </Form.Section>
    </Form.Root>
}
