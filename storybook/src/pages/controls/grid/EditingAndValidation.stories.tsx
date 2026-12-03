import React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { GuidePage } from '../../../guides/GuidePage'
import { getGuide } from '../../../guides/guide'

const meta = {
    title: 'Controls/Grid/Editing and validation',
} satisfies Meta

export default meta

export const EditingAndValidation: StoryObj = {
    name: 'Editing and validation',
    render: () => <GuidePage guide={getGuide('controls/grid-editing')} />,
}
