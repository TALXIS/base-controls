import React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { DemoPage } from '../../demos/DemoPage'
import { DEMOS } from '../../demos/catalog'

const meta = {
    title: 'Make it yours/Your brand',
} satisfies Meta

export default meta

export const YourBrand: StoryObj = {
    name: 'Your brand',
    render: () => <DemoPage demo={DEMOS[6]} previous={DEMOS[5]} next={DEMOS[7]} />,
}
