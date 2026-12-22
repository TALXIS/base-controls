import React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { GuidePage } from '../../../guides/GuidePage'
import { getGuide } from '../../../guides/guide'

const meta = {
    title: 'Controls/Ribbon/Status and failures',
} satisfies Meta

export default meta

export const StatusAndFailures: StoryObj = {
    name: 'Status and failures',
    render: () => <GuidePage guide={getGuide('controls/ribbon-state')} />,
}
