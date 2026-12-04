import React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { GuidePage } from '../../../guides/GuidePage'
import { getGuide } from '../../../guides/guide'

const meta = {
    title: 'Controls/Grid/Rows, columns and selection',
} satisfies Meta

export default meta

export const RowsColumnsAndSelection: StoryObj = {
    name: 'Rows, columns and selection',
    render: () => <GuidePage guide={getGuide('controls/grid-rows')} />,
}
