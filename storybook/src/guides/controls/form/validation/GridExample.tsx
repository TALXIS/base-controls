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
            {/* 2 makes it required on this form only; 3 only marks it as recommended */}
            <Form.Field name='emailaddress1' requiredLevel={2}><Form.Cell><Form.Control /></Form.Cell></Form.Field>
            <Form.Field name='mobilephone' validation={mobileValidation}><Form.Cell><Form.Control /></Form.Cell></Form.Field>
            <Form.Field name='jobtitle' requiredLevel={3}><Form.Cell><Form.Control /></Form.Cell></Form.Field>
            <Form.Field name='postalcode'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
        </Form.Section>
    </Form.Root>
}
