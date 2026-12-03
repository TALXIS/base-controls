import React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { DemoPage } from '../../demos/DemoPage'
import { DEMOS } from '../../demos/catalog'

const meta = {
    title: 'Make it yours/A control of your own',
} satisfies Meta

export default meta

export const AControlOfYourOwn: StoryObj = {
    name: 'A control of your own',
    render: () => <DemoPage demo={DEMOS[10]} previous={DEMOS[9]} />,
}
