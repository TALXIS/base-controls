import React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { DemoPage } from '../../demos/DemoPage'
import { DEMOS } from '../../demos/catalog'

const meta = {
    title: 'Make it yours/Write a grid module',
} satisfies Meta

export default meta

export const WriteAGridModule: StoryObj = {
    name: 'Write a grid module',
    render: () => <DemoPage demo={DEMOS[9]} previous={DEMOS[8]} next={DEMOS[10]} />,
}
