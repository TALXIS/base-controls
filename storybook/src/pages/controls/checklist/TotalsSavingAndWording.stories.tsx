import React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { GuidePage } from '../../../guides/GuidePage'
import { getGuide } from '../../../guides/guide'

const meta = {
    title: 'Controls/Checklist/Totals, saving and wording',
} satisfies Meta

export default meta

export const TotalsSavingAndWording: StoryObj = {
    name: 'Totals, saving and wording',
    render: () => <GuidePage guide={getGuide('controls/checklist-saving')} />,
}
