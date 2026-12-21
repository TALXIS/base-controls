import React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { GuidePage } from '../../../guides/GuidePage'
import { getGuide } from '../../../guides/guide'

const meta = {
    title: 'Controls/Task grid and Gantt/Extend it',
} satisfies Meta

export default meta

export const ExtendIt: StoryObj = {
    name: 'Extend it',
    render: () => <GuidePage guide={getGuide('controls/task-grid-and-gantt-extend')} />,
}
