import React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { GuidePage } from '../../guides/GuidePage'
import { getGuide } from '../../guides/guide'

const meta = {
    title: 'Controls/Isolated frame',
} satisfies Meta

export default meta

export const IsolatedFrame: StoryObj = {
    name: 'Isolated frame',
    render: () => <GuidePage guide={getGuide('controls/isolated-frame')} />,
}
