import React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { GuidePage } from '../../guides/GuidePage'
import { getGuide } from '../../guides/guide'

const meta = {
    title: 'Customise/Theming',
} satisfies Meta

export default meta

export const Theming: StoryObj = {
    name: 'Theming',
    render: () => <GuidePage guide={getGuide('customise/theming')} />,
}
