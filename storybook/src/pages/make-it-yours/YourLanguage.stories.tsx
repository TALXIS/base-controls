import React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { DemoPage } from '../../demos/DemoPage'
import { DEMOS } from '../../demos/catalog'

const meta = {
    title: 'Make it yours/Your language',
} satisfies Meta

export default meta

export const YourLanguage: StoryObj = {
    name: 'Your language',
    render: () => <DemoPage demo={DEMOS[7]} previous={DEMOS[6]} next={DEMOS[8]} />,
}
