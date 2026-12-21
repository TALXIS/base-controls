import React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { GuidePage } from '../../../guides/GuidePage'
import { getGuide } from '../../../guides/guide'

const meta = {
    title: 'Controls/Grid/Work like a spreadsheet',
} satisfies Meta

export default meta

export const WorkLikeASpreadsheet: StoryObj = {
    name: 'Work like a spreadsheet',
    render: () => <GuidePage guide={getGuide('controls/grid-spreadsheet')} />,
}
