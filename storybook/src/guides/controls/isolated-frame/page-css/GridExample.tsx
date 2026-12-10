import React from 'react'
import { ITheme, Stack, Text, Toggle } from '@fluentui/react'
import { Grid, App, createIsolatedComponent, DatasetControl, useAppTheme } from '@talxis/base-controls'
import { loadDeals } from './deals'
import { FRAME_SCRIPTS } from './frameScripts'
import { PORTAL_CSS } from './portalCss'

const Deals = () => <DatasetControl.Root onLoad={loadDeals}>
    <DatasetControl.Header>
        <DatasetControl.Header.End>
            <DatasetControl.QuickFind />
        </DatasetControl.Header.End>
    </DatasetControl.Header>
    <DatasetControl.Body>
        <Grid.ClientSide enableOptionSetColors />
    </DatasetControl.Body>
</DatasetControl.Root>

const FramedDeals = (props: { theme: ITheme }) => <App appTheme={props.theme}><Deals /></App>

const IsolatedDeals = createIsolatedComponent<{ theme: ITheme }>('portal-deals', FramedDeals, { scripts: FRAME_SCRIPTS })

const COLUMN = { root: { flex: '1 1 320px', minWidth: 0 } }

const GridExample = () => {
    const theme = useAppTheme()
    const [isPortalCssOn, setIsPortalCssOn] = React.useState(true)

    return <Stack tokens={{ childrenGap: 12 }}>
        <Toggle label='Old portal CSS' inlineLabel checked={isPortalCssOn} onChange={(_, checked) => setIsPortalCssOn(!!checked)} />
        <div className='old-portal'>
            {isPortalCssOn && <style>{PORTAL_CSS}</style>}
            <Stack horizontal wrap tokens={{ childrenGap: 16 }}>
                <Stack.Item styles={COLUMN}>
                    <Text variant='mediumPlus' block>On the page</Text>
                    <Deals />
                </Stack.Item>
                <Stack.Item styles={COLUMN}>
                    <Text variant='mediumPlus' block>In an isolated frame</Text>
                    <IsolatedDeals theme={theme} frame={{ title: 'Deals in an isolated frame' }} />
                </Stack.Item>
            </Stack>
        </div>
    </Stack>
}
