import React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { GuidePage } from '../../../guides/GuidePage'
import { getGuide } from '../../../guides/guide'

const meta = {
    title: 'Controls/Map/Pins and popups',
} satisfies Meta

export default meta

export const PinsAndPopups: StoryObj = {
    name: 'Pins and popups',
    render: () => <GuidePage guide={getGuide('controls/map-pins')} />,
}
