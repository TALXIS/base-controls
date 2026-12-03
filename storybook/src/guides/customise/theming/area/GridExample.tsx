import React from 'react'
import { ClientSideGrid, DatasetControl, ThemeProvider, useTheme, useThemeBuilder } from '@talxis/base-controls'
import { DefaultButton, PrimaryButton, Stack, Text } from '@fluentui/react'
import { loadStores } from './stores'

const GridExample = () => {
    const pageTheme = useTheme()
    const alert = useThemeBuilder({ theme: pageTheme }, { tint: { hue: '#d13438', strength: 'solid' } })
    const [isDismissed, setIsDismissed] = React.useState(false)

    return <Stack tokens={{ childrenGap: 12 }}>
        {!isDismissed && <ThemeProvider theme={alert} style={{ padding: 12, borderRadius: 4 }}>
            <Stack horizontal wrap verticalAlign='center' horizontalAlign='space-between' tokens={{ childrenGap: 12 }}>
                <Text>Kraków Kazimierz opens in 9 days and has no manager on site yet.</Text>
                <Stack horizontal tokens={{ childrenGap: 8 }}>
                    <PrimaryButton text='Assign a manager' />
                    <DefaultButton text='Later' onClick={() => setIsDismissed(true)} />
                </Stack>
            </Stack>
        </ThemeProvider>}
        <DatasetControl onLoad={loadStores} height='320px'>
            <DatasetControl.Body>
                <ClientSideGrid enableOptionSetColors />
            </DatasetControl.Body>
        </DatasetControl>
    </Stack>
}
