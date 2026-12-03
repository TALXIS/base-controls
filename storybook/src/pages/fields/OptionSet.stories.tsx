import React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { GuidePage } from '../../guides/GuidePage'
import { getGuide } from '../../guides/guide'

const meta = {
    title: 'Fields/Option set',
} satisfies Meta

export default meta

export const OptionSet: StoryObj = {
    name: 'Option set',
    render: () => <GuidePage guide={getGuide('fields/option-set')} />,
}
