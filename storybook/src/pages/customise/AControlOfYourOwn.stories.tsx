import React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { GuidePage } from '../../guides/GuidePage'
import { getGuide } from '../../guides/guide'

const meta = {
    title: 'Customise/A control of your own',
} satisfies Meta

export default meta

export const AControlOfYourOwn: StoryObj = {
    name: 'A control of your own',
    render: () => <GuidePage guide={getGuide('customise/a-control-of-your-own')} />,
}
