import React from 'react'
import { ClientSideGrid, DatasetControl, ThemeProvider, useTheme, useThemeBuilder } from '@talxis/base-controls'
import { DefaultButton, PrimaryButton, Stack, Text } from '@fluentui/react'
import { loadStores } from './stores'

const GridExample = () => {
    const pageTheme = useTheme()
    const [isSignedOff, setIsSignedOff] = React.useState(false)
    const [isDismissed, setIsDismissed] = React.useState(false)
    const banner = useThemeBuilder({ theme: pageTheme }, { tint: { hue: isSignedOff ? '#107c10' : '#d13438', strength: 'solid' } })

    return <Stack tokens={{ childrenGap: 12 }}>
        {!isDismissed && <ThemeProvider theme={banner} style={{ padding: 12, borderRadius: 4 }}>
            <Stack horizontal wrap verticalAlign='center' horizontalAlign='space-between' tokens={{ childrenGap: 12 }}>
                <Text>{isSignedOff ? 'Kraków Kazimierz is signed off and opens on 12 December.' : 'Kraków Kazimierz opens on 12 December and its fit-out is not signed off yet.'}</Text>
                <Stack horizontal tokens={{ childrenGap: 8 }}>
                    {!isSignedOff && <PrimaryButton text='Sign off' onClick={() => setIsSignedOff(true)} />}
                    <DefaultButton text={isSignedOff ? 'Close' : 'Later'} onClick={() => setIsDismissed(true)} />
                </Stack>
            </Stack>
        </ThemeProvider>}
        <DatasetControl onLoad={loadStores} height='300px'>
            <DatasetControl.Body>
                <ClientSideGrid enableOptionSetColors />
            </DatasetControl.Body>
        </DatasetControl>
    </Stack>
}
