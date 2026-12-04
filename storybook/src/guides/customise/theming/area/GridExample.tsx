import React from 'react'
import { ClientSideGrid, DatasetControl, ThemeProvider, useTheme, useThemeBuilder } from '@talxis/base-controls'
import { DefaultButton, Icon, PrimaryButton, Stack, Text } from '@fluentui/react'
import { loadShipments } from './shipments'

const GridExample = () => {
    const [isReleased, setIsReleased] = React.useState(false)
    const banner = useThemeBuilder({ theme: useTheme() }, { tint: { hue: isReleased ? '#107c10' : '#d13438', strength: 'solid' } })

    return <Stack tokens={{ childrenGap: 12 }}>
        <ThemeProvider theme={banner} style={{ padding: '12px 16px', borderRadius: 8 }}>
            <Stack horizontal wrap verticalAlign='center' horizontalAlign='space-between' tokens={{ childrenGap: 12 }}>
                <Stack horizontal verticalAlign='center' tokens={{ childrenGap: 10 }}>
                    <Icon iconName={isReleased ? 'Completed' : 'Blocked2'} style={{ fontSize: 20 }} />
                    <Text>{isReleased ? 'SH-2041 is released and on its way to Kraków.' : 'SH-2041 is held at customs in Rotterdam.'}</Text>
                </Stack>
                {!isReleased && <Stack horizontal tokens={{ childrenGap: 8 }}>
                    <PrimaryButton text='Release' onClick={() => setIsReleased(true)} />
                    <DefaultButton text='Details' />
                </Stack>}
            </Stack>
        </ThemeProvider>
        <DatasetControl onLoad={loadShipments} height='260px'>
            <DatasetControl.Body>
                <ClientSideGrid enableOptionSetColors />
            </DatasetControl.Body>
        </DatasetControl>
    </Stack>
}
