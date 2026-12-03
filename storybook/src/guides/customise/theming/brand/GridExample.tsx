import React from 'react'
import { AppThemeProvider, ClientSideGrid, createRowSelectionModule, createSortingModule, DatasetControl, IThemeColors, useThemeBuilder } from '@talxis/base-controls'
import { Stack, Text } from '@fluentui/react'
import { loadStores } from './stores'

const COLOR_NAMES: { key: keyof IThemeColors; text: string }[] = [
    { key: 'primary', text: 'Accent' },
    { key: 'background', text: 'Background' },
    { key: 'text', text: 'Text' },
]

const GridExample = () => {
    const [colors, setColors] = React.useState<IThemeColors>({ primary: '#6f4e37', background: '#fbf8f4', text: '#2b211a' })
    const theme = useThemeBuilder({ colors })

    return <AppThemeProvider theme={theme} style={{ padding: 16 }}>
        <Stack horizontal wrap tokens={{ childrenGap: 16 }} style={{ marginBottom: 12 }}>
            {COLOR_NAMES.map(color => <label key={color.key} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <input type='color' value={colors[color.key]} onChange={event => setColors({ ...colors, [color.key]: event.target.value })} />
                <Text>{color.text} {colors[color.key]}</Text>
            </label>)}
        </Stack>
        {/* a control reads the theme as it mounts */}
        <DatasetControl key={theme.id} onLoad={loadStores} height='380px'>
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
