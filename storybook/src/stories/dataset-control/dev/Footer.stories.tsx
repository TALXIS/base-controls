import React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { FooterDatasetControls } from '../../../dataset-control/dev/FooterDatasetControls'

const meta = {
    title: 'Dev/DatasetControl/Footer',
    tags: ['dev-only'],
    component: FooterDatasetControls,
    parameters: {
        docs: {
            disable: true,
        },
    },
} satisfies Meta<typeof FooterDatasetControls>

export default meta

type Story = StoryObj<typeof meta>

/** Every combination of the page size switcher, the record count and the paging. */
export const Permutations: Story = {
    name: 'Permutations',
    render: () => <div style={{ padding: 18 }}><FooterDatasetControls /></div>,
}
