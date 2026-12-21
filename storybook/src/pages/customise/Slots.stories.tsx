import React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { GuidePage } from '../../guides/GuidePage'
import { getGuide } from '../../guides/guide'

const meta = {
    title: 'Customise/Slots',
} satisfies Meta

export default meta

export const Slots: StoryObj = {
    name: 'Slots',
    render: () => <GuidePage guide={getGuide('customise/slots')} />,
}
