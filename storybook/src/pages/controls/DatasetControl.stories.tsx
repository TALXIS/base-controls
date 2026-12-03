import React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { GuidePage } from '../../guides/GuidePage'
import { getGuide } from '../../guides/guide'

const meta = {
    title: 'Controls/Dataset control/Overview',
} satisfies Meta

export default meta

export const Overview: StoryObj = {
    name: 'Overview',
    render: () => <GuidePage guide={getGuide('controls/dataset-control')} />,
}
