import React from 'react'
import { Card, RuntimeHost, useRuntime } from '@talxis/base-controls'
import { IconButton, Pivot, PivotItem, Stack, Text, useTheme } from '@fluentui/react'
import { STORES } from './forecast'
import { ForecastRuntime } from './ForecastRuntime'

const BAR_HEIGHT = 120

//drawn only once the runtime has loaded
const Forecast = () => {
    const runtime = useRuntime<ForecastRuntime>()
    const theme = useTheme()
    const busiest = runtime.getBusiestDay()

    return <Stack tokens={{ childrenGap: 16 }}>
        <Stack horizontal horizontalAlign='space-between' verticalAlign='start'>
            <Stack>
                <Text variant='xxLarge' style={{ fontWeight: 600 }}>{busiest.visitors}</Text>
                <Text style={{ color: theme.semanticColors.bodySubtext }}>visitors on {busiest.day}</Text>
            </Stack>
            <IconButton iconProps={{ iconName: 'Refresh' }} title='Load again' ariaLabel='Load again' onClick={() => runtime.lifecycle.remount()} />
        </Stack>
        <Stack horizontal verticalAlign='end' tokens={{ childrenGap: 8 }}>
            {runtime.getDays().map(day => <Stack key={day.day} grow horizontalAlign='center' tokens={{ childrenGap: 4 }}>
                <div style={{
                    width: '100%',
                    height: BAR_HEIGHT * day.visitors / busiest.visitors,
                    borderRadius: 4,
                    background: day === busiest ? theme.palette.themePrimary : theme.palette.themeLight,
                }} />
                <Text variant='small'>{day.day}</Text>
            </Stack>)}
        </Stack>
    </Stack>
}

const GridExample = () => {
    const [storeKey, setStoreKey] = React.useState(STORES[0].key)

    return <Card>
        <Card.Header>
            <Card.Header.Start>
                <Card.Title>Footfall forecast</Card.Title>
            </Card.Header.Start>
        </Card.Header>
        <Card.Body>
            <Pivot selectedKey={storeKey} headersOnly onLinkClick={item => setStoreKey(item!.props.itemKey!)}>
                {STORES.map(store => <PivotItem key={store.key} itemKey={store.key} headerText={store.name} itemIcon='Shop' />)}
            </Pivot>
            <div style={{ height: 240, marginTop: 16 }}>
                {/* createRuntime is read once per mount */}
                <RuntimeHost key={storeKey} createRuntime={() => new ForecastRuntime(storeKey)}>
                    <Forecast />
                </RuntimeHost>
            </div>
        </Card.Body>
    </Card>
}
