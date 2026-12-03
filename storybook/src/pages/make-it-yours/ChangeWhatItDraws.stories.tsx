import React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { DemoPage } from '../../demos/DemoPage'
import { DEMOS } from '../../demos/catalog'

const meta = {
    title: 'Make it yours/Change what it draws',
} satisfies Meta

export default meta

export const ChangeWhatItDraws: StoryObj = {
    name: 'Change what it draws',
    render: () => <DemoPage demo={DEMOS[8]} previous={DEMOS[7]} next={DEMOS[9]} />,
}
