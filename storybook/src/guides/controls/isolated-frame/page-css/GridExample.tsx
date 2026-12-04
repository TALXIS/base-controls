import React from 'react'
import { ITheme, Stack, Text } from '@fluentui/react'
import { App, ClientSideGrid, createIsolatedComponent, DatasetControl, useAppTheme } from '@talxis/base-controls'
import { loadDeals } from './deals'
import { FRAME_SCRIPTS } from './frameScripts'
import { LEGACY_PAGE_CSS } from './legacyPageCss'

const Deals = () => <DatasetControl onLoad={loadDeals}>
    <DatasetControl.Header>
        <DatasetControl.Header.End>
            <DatasetControl.QuickFind />
        </DatasetControl.Header.End>
    </DatasetControl.Header>
    <DatasetControl.Body>
        <ClientSideGrid enableOptionSetColors />
    </DatasetControl.Body>
</DatasetControl>

const FramedDeals = (props: { theme: ITheme }) => <App appTheme={props.theme}><Deals /></App>

const IsolatedDeals = createIsolatedComponent<{ theme: ITheme }>('legacy-page-deals', FramedDeals, { scripts: FRAME_SCRIPTS })

const COLUMN = { root: { flex: '1 1 320px', minWidth: 0 } }

const GridExample = () => {
    const theme = useAppTheme()

    return <div className='legacy-page'>
        <style>{LEGACY_PAGE_CSS}</style>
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
}
