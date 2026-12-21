import React from 'react'
import { Form, INotificationMessage, useField, usePcfContext } from '@talxis/base-controls'

export const AccountMessages = () => {
    const { formatting } = usePcfContext()
    const limit = Number(useField('creditlimit')?.getValue() ?? 0)
    const balance = Number(useField('openbalance')?.getValue() ?? 0)
    //a two-options field holds '1' or '0'
    const isOnHold = useField('creditonhold')?.getValue() === '1'

    const messages: INotificationMessage[] = []
    if (balance > limit) {
        messages.push({ level: 'WARNING', text: `Unpaid invoices are ${formatting.formatCurrency(balance - limit, 2)} over the credit limit.` })
    }
    if (isOnHold) {
        messages.push({ level: 'INFO', text: 'Credit is on hold: new orders wait for approval.' })
    }

    return <Form.Notifications messages={messages} />
}
