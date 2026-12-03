import React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { WelcomePage } from '../demos/WelcomePage'
import { BUILD_WITH_AI_ID, DEMOS, PLAYGROUND_ID } from '../demos/catalog'

const meta = {
    title: 'Welcome',
} satisfies Meta

export default meta

export const Welcome: StoryObj = {
    name: 'Welcome',
    render: () => <WelcomePage demos={DEMOS} playgroundId={PLAYGROUND_ID} buildWithAiId={BUILD_WITH_AI_ID} />,
}
