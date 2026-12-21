import React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { GuidePage } from '../../../guides/GuidePage'
import { getGuide } from '../../../guides/guide'

const meta = {
    title: 'Controls/Task grid and Gantt/Planning in the chart',
} satisfies Meta

export default meta

export const PlanningInTheChart: StoryObj = {
    name: 'Planning in the chart',
    render: () => <GuidePage guide={getGuide('controls/task-grid-and-gantt-planning')} />,
}
