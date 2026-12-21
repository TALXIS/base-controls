import React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { DemoPage } from '../../demos/DemoPage'
import { DEMOS } from '../../demos/catalog'

const meta = {
    title: 'Example apps/Office move plan',
} satisfies Meta

export default meta

export const OfficeMovePlan: StoryObj = {
    name: 'Office move plan',
    render: () => <DemoPage demo={DEMOS[2]} previous={DEMOS[1]} next={DEMOS[3]} />,
}
