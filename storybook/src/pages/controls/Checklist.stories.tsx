import React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { GuidePage } from '../../guides/GuidePage'
import { getGuide } from '../../guides/guide'

const meta = {
    title: 'Controls/Checklist',
} satisfies Meta

export default meta

export const Checklist: StoryObj = {
    name: 'Checklist',
    render: () => <GuidePage guide={getGuide('controls/checklist')} />,
}
