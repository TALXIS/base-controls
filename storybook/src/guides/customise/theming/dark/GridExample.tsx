import React from 'react'
import { Grid, AppThemeProvider, createRowSelectionModule, createSortingModule, DatasetControl, IRibbonCommand, useThemeBuilder } from '@talxis/base-controls'
import { ChoiceGroup, Stack, Text } from '@fluentui/react'
import { loadInvoices } from './invoices'

const BRAND = {
    light: { primary: '#0e7a6d', background: '#f6fbfa', text: '#14302c' },
    dark: { primary: '#4fd1b8', background: '#10201d', text: '#e3f4f0' },
}

const MODES = [
    { key: 'light', text: 'Light', iconProps: { iconName: 'Sunny' } },
    { key: 'dark', text: 'Dark', iconProps: { iconName: 'ClearNight' } },
]

const COMMANDS: IRibbonCommand[] = [
    { id: 'remind', label: 'Send reminders', icon: { name: 'Mail' }, onExecute: () => { } },
    { id: 'export', label: 'Export', icon: { name: 'Download' }, onExecute: () => { } },
]

const GridExample = () => {
    const [mode, setMode] = React.useState<'light' | 'dark'>('dark')
    const theme = useThemeBuilder({ colors: BRAND[mode] })

    return <AppThemeProvider theme={theme} style={{ padding: 16, borderRadius: 8 }}>
        <Stack horizontal wrap horizontalAlign='space-between' verticalAlign='center' tokens={{ childrenGap: 12 }}>
            <Stack>
                <Text variant='xLarge'>Invoices</Text>
                <Text style={{ color: theme.semanticColors.bodySubtext }}>November and December</Text>
            </Stack>
            <ChoiceGroup selectedKey={mode} options={MODES} onChange={(_, option) => setMode(option?.key === 'light' ? 'light' : 'dark')} />
        </Stack>
        <DatasetControl.Root key={theme.id} onLoad={loadInvoices} height='390px'>
            <DatasetControl.Header>
                <DatasetControl.Header.End>
                    <DatasetControl.Ribbon onLoad={() => COMMANDS} />
                    <DatasetControl.QuickFind />
                </DatasetControl.Header.End>
            </DatasetControl.Header>
            <DatasetControl.Body>
                <Grid.ClientSide enableOptionSetColors enableZebra modules={[createRowSelectionModule({ mode: 'multiple' }), createSortingModule()]} />
            </DatasetControl.Body>
        </DatasetControl.Root>
    </AppThemeProvider>
}
