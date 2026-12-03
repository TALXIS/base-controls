import React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { GuidePage } from '../../guides/GuidePage'
import { getGuide } from '../../guides/guide'

const meta = {
    title: 'Controls/Map',
} satisfies Meta

export default meta

export const Map: StoryObj = {
    name: 'Map',
    render: () => <GuidePage guide={getGuide('controls/map')} />,
}
