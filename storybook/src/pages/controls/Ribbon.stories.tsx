import React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { GuidePage } from '../../guides/GuidePage'
import { getGuide } from '../../guides/guide'

const meta = {
    title: 'Controls/Ribbon',
} satisfies Meta

export default meta

export const Ribbon: StoryObj = {
    name: 'Ribbon',
    render: () => <GuidePage guide={getGuide('controls/ribbon')} />,
}
