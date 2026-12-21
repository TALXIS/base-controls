import React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { GuidePage } from '../../guides/GuidePage'
import { getGuide } from '../../guides/guide'

const meta = {
    title: 'Customise/Modules',
} satisfies Meta

export default meta

export const Modules: StoryObj = {
    name: 'Modules',
    render: () => <GuidePage guide={getGuide('customise/modules')} />,
}
