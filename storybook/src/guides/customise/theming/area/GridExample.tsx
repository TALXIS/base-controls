import React from 'react'
import { Grid, DatasetControl, ThemeProvider, useTheme, useThemeBuilder } from '@talxis/base-controls'
import { DefaultButton, Icon, PrimaryButton, Stack, Text } from '@fluentui/react'
import { loadShipments } from './shipments'

const GridExample = () => {
    const [isSent, setIsSent] = React.useState(false)
    const banner = useThemeBuilder({ theme: useTheme() }, { tint: { hue: isSent ? '#107c10' : '#d13438', strength: 'solid' } })

    return <Stack tokens={{ childrenGap: 12 }}>
        <ThemeProvider theme={banner} style={{ padding: '12px 16px', borderRadius: 8 }}>
            <Stack horizontal wrap verticalAlign='center' horizontalAlign='space-between' tokens={{ childrenGap: 12 }}>
                <Stack horizontal verticalAlign='center' tokens={{ childrenGap: 10 }}>
                    <Icon iconName={isSent ? 'Completed' : 'Blocked2'} style={{ fontSize: 20 }} />
                    <Text>{isSent ? 'Customs papers for SH-2041 are sent.' : 'SH-2041 is held in Rotterdam: customs need its papers.'}</Text>
                </Stack>
                {!isSent && <Stack horizontal tokens={{ childrenGap: 8 }}>
                    <PrimaryButton text='Send papers' onClick={() => setIsSent(true)} />
                    <DefaultButton text='Details' />
                </Stack>}
            </Stack>
        </ThemeProvider>
        <DatasetControl.Root onLoad={loadShipments} height='260px'>
            <DatasetControl.Body>
                <Grid.ClientSide enableOptionSetColors />
            </DatasetControl.Body>
        </DatasetControl.Root>
    </Stack>
}
