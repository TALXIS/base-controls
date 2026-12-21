import React from 'react'
import { Card, RuntimeHost, usePcfContext, useRuntime } from '@talxis/base-controls'
import { IconButton, Pivot, PivotItem, ProgressIndicator, Stack, Text } from '@fluentui/react'
import { STORES } from './forecast'
import { ForecastRuntime } from './ForecastRuntime'

//drawn only once the runtime has loaded
const Forecast = () => {
    const runtime = useRuntime<ForecastRuntime>()
    const { formatting } = usePcfContext()
    const busiest = runtime.getBusiestDay()
    const getDayName = (date: Date) => formatting.dateFormattingInfo.abbreviatedDayNames[date.getDay()]

    return <Stack tokens={{ childrenGap: 8 }}>
        <Stack horizontal horizontalAlign='space-between' verticalAlign='center'>
            <Text variant='xLarge'>{formatting.formatInteger(busiest.visitors)} visitors on {getDayName(busiest.date)}</Text>
            <IconButton iconProps={{ iconName: 'Refresh' }} title='Load again' ariaLabel='Load again' onClick={() => runtime.lifecycle.remount()} />
        </Stack>
        {runtime.getDays().map(day => <ProgressIndicator
            key={day.date.toISOString()}
            label={`${getDayName(day.date)}: ${formatting.formatInteger(day.visitors)}`}
            percentComplete={day.visitors / busiest.visitors} />)}
    </Stack>
}

const GridExample = () => {
    const [storeKey, setStoreKey] = React.useState(STORES[0].key)

    return <Card.Root>
        <Card.Header>
            <Card.Header.Start>
                <Card.Title>Footfall forecast</Card.Title>
            </Card.Header.Start>
        </Card.Header>
        <Card.Body>
            <Pivot selectedKey={storeKey} headersOnly onLinkClick={item => setStoreKey(item!.props.itemKey!)}>
                {STORES.map(store => <PivotItem key={store.key} itemKey={store.key} headerText={store.name} itemIcon='Shop' />)}
            </Pivot>
            <div style={{ height: 380, marginTop: 16 }}>
                {/* createRuntime is read once per mount */}
                <RuntimeHost.Root key={storeKey} createRuntime={() => new ForecastRuntime(storeKey)}>
                    <Forecast />
                </RuntimeHost.Root>
            </div>
        </Card.Body>
    </Card.Root>
}
