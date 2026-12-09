import React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { XrmFormXmlBuilderStory } from './XrmFormXmlBuilderStory'

const meta = {
    title: 'Dev/Form/FormXml builder',
    tags: ['dev-only'],
    parameters: {
        layout: 'fullscreen',
        controls: { disable: true },
        docs: {
            disable: true,
        },
        previewTabs: {
            canvas: { hidden: true },
            'storybook/docs/panel': { hidden: true },
        },
        options: {
            showPanel: false,
        },
    },
} satisfies Meta

export default meta

type Story = StoryObj<typeof meta>

export const Overview: Story = {
    name: 'FormXml builder',
    render: () => <XrmFormXmlBuilderStory />,
}
