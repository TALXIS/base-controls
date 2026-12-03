import React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { GuidePage } from '../../guides/GuidePage'
import { getGuide } from '../../guides/guide'

const meta = {
    title: 'Customise/Hooks',
} satisfies Meta

export default meta

export const Hooks: StoryObj = {
    name: 'Hooks',
    render: () => <GuidePage guide={getGuide('customise/hooks')} />,
}
