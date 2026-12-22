import React from 'react'
import dayjs from 'dayjs'
import { createMemoryRecord, Form } from '@talxis/frontend'
import { DataTypes, DateTimeBehavior } from '@talxis/frontend/data'
import { ILanguage } from './languages'

const FIELDS = ['customer', 'phone', 'day', 'express']

const createDelivery = ({ words }: ILanguage) => createMemoryRecord({
    columns: [
        { name: 'customer', displayName: words.customer, dataType: DataTypes.SingleLineText },
        { name: 'phone', displayName: words.phone, dataType: DataTypes.SingleLinePhone },
        { name: 'day', displayName: words.day, dataType: DataTypes.DateAndTimeDateOnly, metadata: { Behavior: DateTimeBehavior.DateOnly } },
        { name: 'express', displayName: words.express, dataType: DataTypes.TwoOptions },
    ],
    data: { deliveryid: 'd1', customer: 'Kavárna Na Rohu', phone: '+420 222 555 010', day: dayjs().add(4, 'day').format('YYYY-MM-DD'), express: true },
    metadata: { PrimaryIdAttribute: 'deliveryid', PrimaryNameAttribute: 'customer' },
})

export const DeliveryForm = (props: { language: ILanguage }) => <Form.Root onLoad={async () => ({ record: createDelivery(props.language) })}>
    <Form.Ribbon />
    <Form.Section label={props.language.words.delivery} layout={{ lg: 1 }}>
        {FIELDS.map(name => <Form.Field key={name} name={name}><Form.Cell id={name}><Form.Control /></Form.Cell></Form.Field>)}
    </Form.Section>
</Form.Root>
