import React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { FieldsScratchGrid } from '../../../grid/dev/FieldsScratchGrid'

const meta = {
    title: 'Dev/Grid/Fields',
    tags: ['dev-only'],
    component: FieldsScratchGrid,
    parameters: {
        docs: {
            disable: true,
        },
    },
} satisfies Meta<typeof FieldsScratchGrid>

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

/** Every field type, each beside copies with other parameters, icons and auto height. */
export const Fields: Story = {
    name: 'Fields',
    render: () => <FullPage><FieldsScratchGrid /></FullPage>,
}
