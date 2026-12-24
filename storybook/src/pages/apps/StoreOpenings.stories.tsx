import React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { DemoPage } from '../../demos/DemoPage'
import { DEMOS } from '../../demos/catalog'

const meta = {
    title: 'Example apps/Store openings',
} satisfies Meta

export default meta

export const StoreOpenings: StoryObj = {
    name: 'Store openings',
    render: () => <DemoPage demo={DEMOS[1]} previous={DEMOS[0]} next={DEMOS[2]} />,
}
