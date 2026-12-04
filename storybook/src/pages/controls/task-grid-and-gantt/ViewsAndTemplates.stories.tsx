import React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { GuidePage } from '../../../guides/GuidePage'
import { getGuide } from '../../../guides/guide'

const meta = {
    title: 'Controls/Task grid and Gantt/Views and templates',
} satisfies Meta

export default meta

export const ViewsAndTemplates: StoryObj = {
    name: 'Views and templates',
    render: () => <GuidePage guide={getGuide('controls/task-grid-and-gantt-views')} />,
}
