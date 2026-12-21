import React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { FillScratchGrid } from '../../../grid/dev/FillScratchGrid'

const meta = {
    title: 'Dev/Grid/Copy and fill',
    tags: ['dev-only'],
    component: FillScratchGrid,
    parameters: {
        docs: {
            disable: true,
        },
    },
} satisfies Meta<typeof FillScratchGrid>

/** The chain from the viewport down to the grid, so `height: 100%` on the grid means the page. */
const FullPage = (props: { children?: React.ReactNode }) => <>
    <style>{`
        html, body, #storybook-root { height: 100%; margin: 0; }
        #storybook-root, #storybook-root > div, #storybook-root > div > div { display: flex; flex-direction: column; flex: 1; min-height: 0; }
    `}</style>
    {props.children}
</>

export default meta

type Story = StoryObj<typeof meta>

/** Every data type, with copying and the fill handle on. */
export const CopyAndFill: Story = {
    name: 'Copy and fill',
    render: () => <FullPage><FillScratchGrid /></FullPage>,
}
