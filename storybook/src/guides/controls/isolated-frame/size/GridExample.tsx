import React from 'react'
import { ITheme, mergeStyles, Stack, Text, Toggle } from '@fluentui/react'
import { Grid, App, createIsolatedComponent, DatasetControl, useAppTheme, useDataProvider } from '@talxis/base-controls'
import { Operators, Type } from '@talxis/base-controls/data'
import { loadDeals, WON } from './deals'
import { FRAME_SCRIPTS } from './frameScripts'

interface IFramedDealsProps {
    theme: ITheme
    isWonShown: boolean
    /** Set to `100%` in a frame of fixed height. */
    height?: string
}

const FRAME_ROOT_CLASS = mergeStyles({ height: '100%' })

const OPEN_DEALS = { filterOperator: Type.And.Value, conditions: [{ attributeName: 'stage', conditionOperator: Operators.DoesNotEqual.Value, value: String(WON) }] }

const WonDealsFilter = (props: { isWonShown: boolean }) => {
    const provider = useDataProvider()

    React.useEffect(() => {
        provider.setFiltering(props.isWonShown ? null : OPEN_DEALS)
        provider.refresh()
    }, [props.isWonShown])

    return null
}

const FramedDeals = (props: IFramedDealsProps) => <App appTheme={props.theme} className={FRAME_ROOT_CLASS}>
    <DatasetControl.Root onLoad={loadDeals} height={props.height}>
        <WonDealsFilter isWonShown={props.isWonShown} />
        <DatasetControl.Body>
            <Grid.ClientSide enableOptionSetColors />
        </DatasetControl.Body>
    </DatasetControl.Root>
</App>

const IsolatedDeals = createIsolatedComponent<IFramedDealsProps>('sized-deals', FramedDeals, { scripts: FRAME_SCRIPTS })

const COLUMN = { root: { flex: '1 1 320px', minWidth: 0 } }

const GridExample = () => {
    const theme = useAppTheme()
    const [isWonShown, setIsWonShown] = React.useState(false)
    const frameClassName = React.useMemo(() => mergeStyles({ outline: `1px solid ${theme.semanticColors.bodyDivider}` }), [theme])

    return <Stack tokens={{ childrenGap: 12 }}>
        <Toggle label='Won deals too' inlineLabel checked={isWonShown} onChange={(_, checked) => setIsWonShown(!!checked)} />
        <Stack horizontal wrap verticalAlign='start' tokens={{ childrenGap: 16 }}>
            <Stack.Item styles={COLUMN}>
                <Text variant='mediumPlus' block>Follows its content</Text>
                <IsolatedDeals theme={theme} isWonShown={isWonShown} frame={{ title: 'Deals in a frame that follows its content', className: frameClassName }} />
            </Stack.Item>
            <Stack.Item styles={COLUMN}>
                <Text variant='mediumPlus' block>Fixed at 240 px</Text>
                <IsolatedDeals theme={theme} isWonShown={isWonShown} height='100%' frame={{ title: 'Deals in a frame of fixed height', height: '240px', className: frameClassName }} />
            </Stack.Item>
        </Stack>
    </Stack>
}
