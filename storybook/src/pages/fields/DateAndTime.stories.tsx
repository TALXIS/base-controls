import React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { GuidePage } from '../../guides/GuidePage'
import { getGuide } from '../../guides/guide'

const meta = {
    title: 'Fields/Date and time',
} satisfies Meta

export default meta

export const DateAndTime: StoryObj = {
    name: 'Date and time',
    render: () => <GuidePage guide={getGuide('fields/date-and-time')} />,
}
