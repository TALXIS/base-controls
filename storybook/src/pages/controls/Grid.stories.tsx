import React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { GuidePage } from '../../guides/GuidePage'
import { getGuide } from '../../guides/guide'

const meta = {
    title: 'Controls/Grid',
} satisfies Meta

export default meta

export const Grid: StoryObj = {
    name: 'Grid',
    render: () => <GuidePage guide={getGuide('controls/grid')} />,
}
