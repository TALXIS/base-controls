import React from 'react'
import { DatasetControl, Grid, ThemeProvider, useTheme, useThemeBuilder } from '@talxis/frontend'
import { Icon, PrimaryButton, Stack, Text } from '@fluentui/react'
import { createShipments, HELD_ID, IN_TRANSIT } from './shipments'

const GridExample = () => {
    const [isSent, setIsSent] = React.useState(false)
    const [provider] = React.useState(createShipments)
    const banner = useThemeBuilder({ theme: useTheme() }, { tint: { hue: isSent ? '#107c10' : '#d13438', strength: 'solid' } })

    const sendPapers = () => {
        provider.getRecordsMap()[HELD_ID].setValue('status', IN_TRANSIT)
        setIsSent(true)
    }

    return <Stack tokens={{ childrenGap: 12 }}>
        <ThemeProvider theme={banner} style={{ padding: '12px 16px', borderRadius: 8 }}>
            <Stack horizontal wrap verticalAlign='center' horizontalAlign='space-between' tokens={{ childrenGap: 12 }}>
                <Stack horizontal verticalAlign='center' tokens={{ childrenGap: 10 }}>
                    <Icon iconName={isSent ? 'Completed' : 'Blocked2'} style={{ fontSize: 20 }} />
                    <Text>{isSent ? 'SH-2041 has its papers and is on its way again.' : 'SH-2041 is held in Rotterdam: customs need its papers.'}</Text>
                </Stack>
                {!isSent && <PrimaryButton text='Send papers' onClick={sendPapers} />}
            </Stack>
        </ThemeProvider>
        <DatasetControl.Root onLoad={async () => ({ provider })} height='270px'>
            <DatasetControl.Body>
                <Grid.ClientSide enableOptionSetColors />
            </DatasetControl.Body>
        </DatasetControl.Root>
    </Stack>
}
