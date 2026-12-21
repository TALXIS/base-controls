import React from 'react'
import { Form, useField } from '@talxis/base-controls'
import { INVOICE } from './order'

//RequiredLevelEnum.None and RequiredLevelEnum.ApplicationRequired
const NONE = 0
const REQUIRED = 2

export const OrderFields = () => {
    const isInvoice = Number(useField('paymentmethod')?.getValue()) === INVOICE
    //a two-options field holds '1' or '0'
    const deliversElsewhere = useField('deliverelsewhere')?.getValue() === '1'
    const orderNumberLevel = isInvoice ? REQUIRED : NONE
    const addressLevel = deliversElsewhere ? REQUIRED : NONE

    return <>
        <Form.Section label='Payment' layout={{ lg: 1 }}>
            <Form.Field name='customer'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
            <Form.Field name='paymentmethod'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
            <Form.Field name='ponumber' requiredLevel={orderNumberLevel}>
                <Form.Cell id='ponumber' requiredLevel={orderNumberLevel}><Form.Control disabled={!isInvoice} /></Form.Cell>
            </Form.Field>
            <Form.Field name='deliverelsewhere'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
        </Form.Section>
        <Form.Section label='Delivery address' layout={{ lg: 1 }} visible={deliversElsewhere}>
            <Form.Field name='deliverystreet' requiredLevel={addressLevel}>
                <Form.Cell requiredLevel={addressLevel}><Form.Control /></Form.Cell>
            </Form.Field>
            <Form.Field name='deliverycity' requiredLevel={addressLevel}>
                <Form.Cell requiredLevel={addressLevel}><Form.Control /></Form.Cell>
            </Form.Field>
        </Form.Section>
    </>
}
