import React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { GuidePage } from '../../guides/GuidePage'
import { getGuide } from '../../guides/guide'

const meta = {
    title: 'Fields/Lookup',
} satisfies Meta

export default meta

export const Lookup: StoryObj = {
    name: 'Lookup',
    render: () => <GuidePage guide={getGuide('fields/lookup')} />,
}
