import React from 'react'
import { OrderForm } from './OrderForm'
import { OrderList } from './OrderList'

//start with undefined to open on the list
const FIRST_ORDER: IOpenedOrder = { orderId: 'o1042' }

interface IOpenedOrder {
    /** Left out for a new order. */
    orderId?: string
}

export const GridExample = () => {
    const [opened, setOpened] = React.useState<IOpenedOrder | undefined>(FIRST_ORDER)
    return opened
        ? <OrderForm orderId={opened.orderId} onClose={() => setOpened(undefined)} />
        : <OrderList onOpen={orderId => setOpened({ orderId })} />
}
