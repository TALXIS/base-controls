import React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { GuidePage } from '../../../guides/GuidePage'
import { getGuide } from '../../../guides/guide'

const meta = {
    title: 'Controls/Ribbon/When something fails',
} satisfies Meta

export default meta

export const WhenSomethingFails: StoryObj = {
    name: 'When something fails',
    render: () => <GuidePage guide={getGuide('controls/ribbon-failures')} />,
}
