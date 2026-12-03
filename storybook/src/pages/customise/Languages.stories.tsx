import React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { GuidePage } from '../../guides/GuidePage'
import { getGuide } from '../../guides/guide'

const meta = {
    title: 'Customise/Languages',
} satisfies Meta

export default meta

export const Languages: StoryObj = {
    name: 'Languages',
    render: () => <GuidePage guide={getGuide('customise/languages')} />,
}
