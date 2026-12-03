import React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { GuidePage } from '../../guides/GuidePage'
import { getGuide } from '../../guides/guide'

const meta = {
    title: 'Fields/Duration',
} satisfies Meta

export default meta

export const Duration: StoryObj = {
    name: 'Duration',
    render: () => <GuidePage guide={getGuide('fields/duration')} />,
}
