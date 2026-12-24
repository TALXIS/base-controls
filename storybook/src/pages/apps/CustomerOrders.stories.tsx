import React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { DemoPage } from '../../demos/DemoPage'
import { DEMOS } from '../../demos/catalog'

const meta = {
    title: 'Example apps/Customer orders',
} satisfies Meta

export default meta

export const CustomerOrders: StoryObj = {
    name: 'Customer orders',
    render: () => <DemoPage demo={DEMOS[0]} next={DEMOS[1]} />,
}
