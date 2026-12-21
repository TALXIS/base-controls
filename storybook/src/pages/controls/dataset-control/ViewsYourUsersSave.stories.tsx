import React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { GuidePage } from '../../../guides/GuidePage'
import { getGuide } from '../../../guides/guide'

const meta = {
    title: 'Controls/Dataset control/Views your users save',
} satisfies Meta

export default meta

export const ViewsYourUsersSave: StoryObj = {
    name: 'Views your users save',
    render: () => <GuidePage guide={getGuide('controls/dataset-control-user-views')} />,
}
