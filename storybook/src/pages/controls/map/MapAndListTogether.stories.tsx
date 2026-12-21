import React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { GuidePage } from '../../../guides/GuidePage'
import { getGuide } from '../../../guides/guide'

const meta = {
    title: 'Controls/Map/Map and list together',
} satisfies Meta

export default meta

export const MapAndListTogether: StoryObj = {
    name: 'Map and list together',
    render: () => <GuidePage guide={getGuide('controls/map-list')} />,
}
