import React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { GuidePage } from '../../../guides/GuidePage'
import { getGuide } from '../../../guides/guide'

const meta = {
    title: 'Controls/Form/Saving your way',
} satisfies Meta

export default meta

export const SavingYourWay: StoryObj = {
    name: 'Saving your way',
    render: () => <GuidePage guide={getGuide('controls/form-saving')} />,
}
