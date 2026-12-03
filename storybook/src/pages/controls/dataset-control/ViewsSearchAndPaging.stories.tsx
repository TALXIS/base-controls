import React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { GuidePage } from '../../../guides/GuidePage'
import { getGuide } from '../../../guides/guide'

const meta = {
    title: 'Controls/Dataset control/Views, search and paging',
} satisfies Meta

export default meta

export const ViewsSearchAndPaging: StoryObj = {
    name: 'Views, search and paging',
    render: () => <GuidePage guide={getGuide('controls/dataset-control-views')} />,
}
