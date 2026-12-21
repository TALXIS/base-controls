import React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { GuidePage } from '../../../guides/GuidePage'
import { getGuide } from '../../../guides/guide'

const meta = {
    title: 'Controls/Task grid and Gantt/People, checklists and custom columns',
} satisfies Meta

export default meta

export const PeopleChecklistsAndCustomColumns: StoryObj = {
    name: 'People, checklists and custom columns',
    render: () => <GuidePage guide={getGuide('controls/task-grid-and-gantt-columns')} />,
}
