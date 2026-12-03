import React from 'react'
import { RuntimeHost, useRuntime } from '@talxis/base-controls'
import { ChoiceGroup, DefaultButton, Stack, Text } from '@fluentui/react'
import { STORES } from './forecast'
import { ForecastRuntime } from './ForecastRuntime'

//drawn only once the runtime has loaded
const Forecast = () => {
    const runtime = useRuntime<ForecastRuntime>()
    const forecast = runtime.getForecast()
    return <Stack tokens={{ childrenGap: 8 }} horizontalAlign='start'>
        <Text variant='xLarge'>About {forecast.visitorsPerDay} visitors a day</Text>
        <Text>Busiest on {forecast.busiestDay}.</Text>
        <DefaultButton text='Load again' iconProps={{ iconName: 'Refresh' }} onClick={() => runtime.lifecycle.remount()} />
    </Stack>
}

const GridExample = () => {
    const [storeId, setStoreId] = React.useState(STORES[0].storeid)

    return <Stack tokens={{ childrenGap: 12 }}>
        <ChoiceGroup
            label='Store'
            selectedKey={storeId}
            options={STORES.map(store => ({ key: store.storeid, text: store.name }))}
            onChange={(_, option) => setStoreId(option!.key)} />
        <div style={{ minHeight: 140 }}>
            {/* createRuntime is read once per mount */}
            <RuntimeHost key={storeId} createRuntime={() => new ForecastRuntime(storeId)}>
                <Forecast />
            </RuntimeHost>
        </div>
    </Stack>
}
