import React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { IRibbonCommand, PcfContextProvider, Ribbon } from '@talxis/base-controls'

const meta = {
    title: 'Dev/Ribbon/Icon only',
    tags: ['dev-only'],
    parameters: {
        controls: { disable: true },
        docs: {
            disable: true,
        },
    },
} satisfies Meta

export default meta

type Story = StoryObj<typeof meta>

const wait = (milliseconds: number) => new Promise<void>(resolve => setTimeout(resolve, milliseconds))

const COMMANDS: IRibbonCommand[] = [
    { id: 'save', label: 'Save', icon: { name: 'Save' }, onExecute: () => {} },
    { id: 'refresh', label: 'Refresh', icon: { name: 'Refresh', only: true }, onExecute: () => {} },
    { id: 'share', label: 'Share', tooltip: 'Share with your team', icon: { name: 'Share', only: true }, onExecute: () => {} },
    { id: 'delete', label: 'Delete', icon: { name: 'Delete', only: true }, disabled: true, onExecute: () => {} },
    {
        id: 'export',
        label: 'Export',
        icon: { name: 'Download', only: true },
        commands: [
            { id: 'excel', label: 'Excel', icon: { name: 'ExcelDocument' }, onExecute: () => {} },
            { id: 'csv', label: 'CSV', icon: { name: 'TextDocument' }, onExecute: () => {} },
        ],
    },
    { id: 'slow', label: 'Takes two seconds', icon: { name: 'Clock', only: true }, onExecute: () => wait(2000) },
]

const IconOnlyRibbon = (props: { width?: number; align?: 'start' | 'end' }) => <PcfContextProvider>
    <div style={{ padding: 18, width: props.width, border: '1px dashed #c8c6c4' }}>
        <Ribbon.Root onLoad={() => COMMANDS} align={props.align} />
    </div>
</PcfContextProvider>

/** Labelled and icon-only commands side by side: a tooltip, no tooltip, disabled, a menu and one that runs for two seconds. */
export const Mixed: Story = {
    name: 'Mixed',
    render: () => <IconOnlyRibbon />,
}

/** Too narrow for every command, so the rest go to the overflow menu under their labels. */
export const Narrow: Story = {
    name: 'Narrow',
    render: () => <IconOnlyRibbon width={220} />,
}

/** The same commands drawn against the end. */
export const AlignedToEnd: Story = {
    name: 'Aligned to end',
    render: () => <IconOnlyRibbon align='end' />,
}
