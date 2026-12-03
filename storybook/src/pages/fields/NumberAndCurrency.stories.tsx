import React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { GuidePage } from '../../guides/GuidePage'
import { getGuide } from '../../guides/guide'

const meta = {
    title: 'Fields/Number and currency',
} satisfies Meta

export default meta

export const NumberAndCurrency: StoryObj = {
    name: 'Number and currency',
    render: () => <GuidePage guide={getGuide('fields/number-and-currency')} />,
}
