import React from 'react'
import { IconButton, Stack, Text } from '@fluentui/react'
import { Form, useField, useForm, usePcfContext } from '@talxis/frontend'
import { openOrder } from './openOrder'
import { OrderLines } from './OrderLines'

const OrderHeader = (props: { onClose: () => void }) => {
    const form = useForm()
    const number = useField('number')
    const { navigation } = usePcfContext()

    const close = async () => {
        if (!form.isDirty() || (await navigation.openConfirmDialog({ text: 'Leave the order without saving it?' })).confirmed) {
            props.onClose()
        }
    }

    return <Stack horizontal verticalAlign='center' tokens={{ childrenGap: 8 }}>
        <IconButton iconProps={{ iconName: 'Back' }} title='All orders' ariaLabel='All orders' onClick={close} />
        <Text variant='xLarge' as='h1'>{number?.getFormattedValue()}</Text>
        {/* the one Save, for the order and its lines */}
        <Stack.Item grow><Form.Ribbon /></Stack.Item>
    </Stack>
}

interface IOrderFormProps {
    /** Left out for a new order. */
    orderId?: string
    onClose: () => void
}

export const OrderForm = (props: IOrderFormProps) => {
    const [{ record, lines }] = React.useState(() => openOrder(props.orderId))

    return <Form.Root onLoad={async () => ({ record })}>
        <OrderHeader onClose={props.onClose} />
        {/* why a save was refused */}
        <Form.Notifications />
        <Form.Section label='Order' layout={{ lg: 4, md: 2, sm: 2 }} cellLabelPosition='Top'>
            <Form.Field name='customer'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
            <Form.Field name='deliverydate'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
            <Form.Field name='status'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
            <Form.Field name='notes'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
        </Form.Section>
        <Form.Section label='Order lines' layout={{ lg: 1 }}>
            <OrderLines lines={lines} />
        </Form.Section>
    </Form.Root>
}
