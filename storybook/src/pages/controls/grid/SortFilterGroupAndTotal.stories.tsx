import React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { GuidePage } from '../../../guides/GuidePage'
import { getGuide } from '../../../guides/guide'

const meta = {
    title: 'Controls/Grid/Sort, filter, group and total',
} satisfies Meta

export default meta

export const SortFilterGroupAndTotal: StoryObj = {
    name: 'Sort, filter, group and total',
    render: () => <GuidePage guide={getGuide('controls/grid-sorting')} />,
}
