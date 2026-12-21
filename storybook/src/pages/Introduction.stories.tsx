import React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { IntroductionPage } from '../guides/IntroductionPage'
import { APP_DEMOS, BUILD_WITH_AI_ID, PLAYGROUND_ID } from '../demos/catalog'

const meta = {
    title: 'Introduction',
} satisfies Meta

export default meta

export const Introduction: StoryObj = {
    name: 'Introduction',
    render: () => <IntroductionPage apps={APP_DEMOS} playgroundId={PLAYGROUND_ID} buildWithAiId={BUILD_WITH_AI_ID} />,
}
