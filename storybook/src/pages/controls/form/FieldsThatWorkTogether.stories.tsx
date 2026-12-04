import React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { GuidePage } from '../../../guides/GuidePage'
import { getGuide } from '../../../guides/guide'

const meta = {
    title: 'Controls/Form/Fields that work together',
} satisfies Meta

export default meta

export const FieldsThatWorkTogether: StoryObj = {
    name: 'Fields that work together',
    render: () => <GuidePage guide={getGuide('controls/form-rules')} />,
}
