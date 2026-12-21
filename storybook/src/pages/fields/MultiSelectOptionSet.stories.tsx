import React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { GuidePage } from '../../guides/GuidePage'
import { getGuide } from '../../guides/guide'

const meta = {
    title: 'Fields/Multi-select option set',
} satisfies Meta

export default meta

export const MultiSelectOptionSet: StoryObj = {
    name: 'Multi-select option set',
    render: () => <GuidePage guide={getGuide('fields/multi-select-option-set')} />,
}
