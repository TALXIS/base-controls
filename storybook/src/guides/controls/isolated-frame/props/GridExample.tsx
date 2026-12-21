import React from 'react'
import { ITheme, Stack, Text, Toggle } from '@fluentui/react'
import { Grid, App, createIsolatedComponent, DatasetControl, useAppTheme, useDataProvider, useEventEmitter } from '@talxis/base-controls'
import { Operators, Type } from '@talxis/base-controls/data'
import { loadDeals, WON } from './deals'
import { FRAME_SCRIPTS } from './frameScripts'

interface IFramedDealsProps {
    theme: ITheme
    isOpenOnly: boolean
    onCountChanged: (count: number) => void
}

const OPEN_DEALS = { filterOperator: Type.And.Value, conditions: [{ attributeName: 'stage', conditionOperator: Operators.DoesNotEqual.Value, value: String(WON) }] }

const OpenDealsFilter = (props: Omit<IFramedDealsProps, 'theme'>) => {
    const provider = useDataProvider()
    useEventEmitter(provider, 'onNewDataLoaded', () => props.onCountChanged(provider.getRecords().length))

    React.useEffect(() => {
        provider.setFiltering(props.isOpenOnly ? OPEN_DEALS : null)
        provider.refresh()
    }, [props.isOpenOnly])

    return null
}

const FramedDeals = (props: IFramedDealsProps) => <App appTheme={props.theme}>
    <DatasetControl.Root onLoad={loadDeals}>
        <OpenDealsFilter isOpenOnly={props.isOpenOnly} onCountChanged={props.onCountChanged} />
        <DatasetControl.Body>
            <Grid.ClientSide enableOptionSetColors />
        </DatasetControl.Body>
    </DatasetControl.Root>
</App>

const IsolatedDeals = createIsolatedComponent<IFramedDealsProps>('filtered-deals', FramedDeals, { scripts: FRAME_SCRIPTS })

const GridExample = () => {
    const theme = useAppTheme()
    const [isOpenOnly, setIsOpenOnly] = React.useState(false)
    const [count, setCount] = React.useState<number>()

    return <Stack tokens={{ childrenGap: 12 }}>
        <Toggle label='Open deals only' inlineLabel checked={isOpenOnly} onChange={(_, checked) => setIsOpenOnly(!!checked)} />
        <Text>{count === undefined ? 'The frame is loading.' : `The frame shows ${count} deals.`}</Text>
        <IsolatedDeals theme={theme} isOpenOnly={isOpenOnly} onCountChanged={setCount} frame={{ title: 'Deals the page filters' }} />
    </Stack>
}
