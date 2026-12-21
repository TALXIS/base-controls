import React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { GuidePage } from '../../guides/GuidePage'
import { getGuide } from '../../guides/guide'

const meta = {
    title: 'Controls/Runtime',
} satisfies Meta

export default meta

export const Runtime: StoryObj = {
    name: 'Runtime',
    render: () => <GuidePage guide={getGuide('controls/runtime')} />,
}
