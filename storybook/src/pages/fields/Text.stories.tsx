import React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { GuidePage } from '../../guides/GuidePage'
import { getGuide } from '../../guides/guide'

const meta = {
    title: 'Fields/Text',
} satisfies Meta

export default meta

export const Text: StoryObj = {
    name: 'Text',
    render: () => <GuidePage guide={getGuide('fields/text')} />,
}
