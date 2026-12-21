import React from 'react'
import { Form } from '@talxis/frontend'
import { order } from './order'
import { OrderFields } from './OrderFields'

const GridExample = () => <Form.Root onLoad={async () => ({ record: order })}>
    <Form.Ribbon />
    <Form.Notifications />
    <OrderFields />
</Form.Root>
