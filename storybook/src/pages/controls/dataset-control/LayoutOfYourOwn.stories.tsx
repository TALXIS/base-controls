import React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { GuidePage } from '../../../guides/GuidePage'
import { getGuide } from '../../../guides/guide'

const meta = {
    title: 'Controls/Dataset control/Layout of your own',
} satisfies Meta

export default meta

export const LayoutOfYourOwn: StoryObj = {
    name: 'Layout of your own',
    render: () => <GuidePage guide={getGuide('controls/dataset-control-layout')} />,
}
