import React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { BuildWithAiPage } from '../demos/BuildWithAiPage'

const meta = {
    title: 'Build with AI',
} satisfies Meta

export default meta

export const BuildWithAi: StoryObj = {
    name: 'Build with AI',
    render: () => <BuildWithAiPage />,
}
