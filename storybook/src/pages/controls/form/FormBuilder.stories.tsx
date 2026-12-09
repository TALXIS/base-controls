import React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { XrmFormXmlBuilderStory } from '../../../stories/form/XrmFormXmlBuilderStory'

const meta = {
    title: 'Controls/Form/Form builder',
    parameters: {
        layout: 'fullscreen',
    },
} satisfies Meta

export default meta

export const FormBuilder: StoryObj = {
    name: 'Form builder',
    render: () => <XrmFormXmlBuilderStory />,
}
