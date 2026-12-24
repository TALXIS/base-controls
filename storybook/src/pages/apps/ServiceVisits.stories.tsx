import React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { DemoPage } from '../../demos/DemoPage'
import { DEMOS } from '../../demos/catalog'

const meta = {
    title: 'Example apps/Service visits',
} satisfies Meta

export default meta

export const ServiceVisits: StoryObj = {
    name: 'Service visits',
    render: () => <DemoPage demo={DEMOS[4]} previous={DEMOS[3]} next={DEMOS[5]} />,
}
