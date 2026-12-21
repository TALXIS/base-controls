import React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { GuidePage } from '../../guides/GuidePage'
import { getGuide } from '../../guides/guide'

const meta = {
    title: 'Fields/Two options',
} satisfies Meta

export default meta

export const TwoOptions: StoryObj = {
    name: 'Two options',
    render: () => <GuidePage guide={getGuide('fields/two-options')} />,
}
