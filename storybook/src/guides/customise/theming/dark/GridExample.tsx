import React from 'react'
import { AppThemeProvider, ClientSideGrid, createRowSelectionModule, createSortingModule, DatasetControl, useTheme, useThemeBuilder } from '@talxis/base-controls'
import { Toggle } from '@fluentui/react'
import { loadStores } from './stores'

const BRAND = {
    light: { primary: '#6f4e37', background: '#fbf8f4', text: '#2b211a' },
    dark: { primary: '#d4a373', background: '#1f1813', text: '#f3ebe3' },
}

const GridExample = () => {
    const pageTheme = useTheme()
    const [isDark, setIsDark] = React.useState(!!pageTheme.isInverted)
    const theme = useThemeBuilder({ colors: isDark ? BRAND.dark : BRAND.light })

    return <AppThemeProvider theme={theme} style={{ padding: 16 }}>
        <Toggle label='Dark' inlineLabel checked={isDark} onChange={(_, checked) => setIsDark(!!checked)} />
        <DatasetControl key={theme.id} onLoad={loadStores} height='350px'>
            <DatasetControl.Header>
                <DatasetControl.Header.End>
                    <DatasetControl.Ribbon />
                    <DatasetControl.QuickFind />
                </DatasetControl.Header.End>
            </DatasetControl.Header>
            <DatasetControl.Body>
                <ClientSideGrid enableOptionSetColors modules={[createRowSelectionModule({ mode: 'multiple' }), createSortingModule()]} />
            </DatasetControl.Body>
        </DatasetControl>
    </AppThemeProvider>
}
