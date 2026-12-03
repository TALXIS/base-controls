import React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { GuidePage } from '../../../guides/GuidePage'
import { getGuide } from '../../../guides/guide'

const meta = {
    title: 'Controls/Dataset control/Extend it',
} satisfies Meta

export default meta

export const ExtendIt: StoryObj = {
    name: 'Extend it',
    render: () => <GuidePage guide={getGuide('controls/dataset-control-extend')} />,
}
