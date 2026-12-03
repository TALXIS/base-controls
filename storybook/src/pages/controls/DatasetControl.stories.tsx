import React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { GuidePage } from '../../guides/GuidePage'
import { getGuide } from '../../guides/guide'

const meta = {
    title: 'Controls/Dataset control',
} satisfies Meta

export default meta

export const DatasetControl: StoryObj = {
    name: 'Dataset control',
    render: () => <GuidePage guide={getGuide('controls/dataset-control')} />,
}
