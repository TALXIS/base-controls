import React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { DemoPage } from '../../demos/DemoPage'
import { DEMOS } from '../../demos/catalog'

const meta = {
    title: 'Apps/Trip planner',
} satisfies Meta

export default meta

export const TripPlanner: StoryObj = {
    name: 'Trip planner',
    render: () => <DemoPage demo={DEMOS[3]} previous={DEMOS[2]} next={DEMOS[4]} />,
}
