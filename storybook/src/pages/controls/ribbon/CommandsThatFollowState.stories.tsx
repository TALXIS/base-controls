import React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { GuidePage } from '../../../guides/GuidePage'
import { getGuide } from '../../../guides/guide'

const meta = {
    title: 'Controls/Ribbon/Commands that follow state',
} satisfies Meta

export default meta

export const CommandsThatFollowState: StoryObj = {
    name: 'Commands that follow state',
    render: () => <GuidePage guide={getGuide('controls/ribbon-state')} />,
}
