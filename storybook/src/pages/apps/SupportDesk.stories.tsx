import React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { DemoPage } from '../../demos/DemoPage'
import { DEMOS } from '../../demos/catalog'

const meta = {
    title: 'Example apps/Support desk',
} satisfies Meta

export default meta

export const SupportDesk: StoryObj = {
    name: 'Support desk',
    render: () => <DemoPage demo={DEMOS[5]} previous={DEMOS[4]} next={DEMOS[6]} />,
}
