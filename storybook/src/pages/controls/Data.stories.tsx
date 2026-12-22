import React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { GuidePage } from '../../guides/GuidePage'
import { getGuide } from '../../guides/guide'

const meta = {
    title: 'Controls/Data',
} satisfies Meta

export default meta

export const Data: StoryObj = {
    name: 'Data',
    render: () => <GuidePage guide={getGuide('controls/data')} />,
}
