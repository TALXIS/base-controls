import React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { GuidePage } from '../../guides/GuidePage'
import { getGuide } from '../../guides/guide'

const meta = {
    title: 'Fields/All fields',
} satisfies Meta

export default meta

export const AllFields: StoryObj = {
    name: 'All fields',
    render: () => <GuidePage guide={getGuide('fields/all-fields')} />,
}
