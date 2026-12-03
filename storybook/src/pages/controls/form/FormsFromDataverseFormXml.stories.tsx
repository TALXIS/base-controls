import React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { GuidePage } from '../../../guides/GuidePage'
import { getGuide } from '../../../guides/guide'

const meta = {
    title: 'Controls/Form/Forms from Dataverse FormXml',
} satisfies Meta

export default meta

export const FormsFromDataverseFormXml: StoryObj = {
    name: 'Forms from Dataverse FormXml',
    render: () => <GuidePage guide={getGuide('controls/form-dataverse')} />,
}
