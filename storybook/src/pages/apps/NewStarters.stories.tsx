import React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { DemoPage } from '../../demos/DemoPage'
import { DEMOS } from '../../demos/catalog'

const meta = {
    title: 'Example apps/New starters',
} satisfies Meta

export default meta

export const NewStarters: StoryObj = {
    name: 'New starters',
    render: () => <DemoPage demo={DEMOS[6]} previous={DEMOS[5]} />,
}
