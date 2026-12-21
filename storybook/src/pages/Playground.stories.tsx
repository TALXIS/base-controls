import React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { PlaygroundPage } from '../demos/PlaygroundPage'
import { DEMOS } from '../demos/catalog'

const meta = {
    title: 'Playground',
} satisfies Meta

export default meta

export const Playground: StoryObj = {
    name: 'Playground',
    render: () => <PlaygroundPage demos={DEMOS} />,
}
