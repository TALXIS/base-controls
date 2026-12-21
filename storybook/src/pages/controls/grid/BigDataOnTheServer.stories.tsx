import React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { GuidePage } from '../../../guides/GuidePage'
import { getGuide } from '../../../guides/guide'

const meta = {
    title: 'Controls/Grid/Big data on the server',
} satisfies Meta

export default meta

export const BigDataOnTheServer: StoryObj = {
    name: 'Big data on the server',
    render: () => <GuidePage guide={getGuide('controls/grid-server')} />,
}
