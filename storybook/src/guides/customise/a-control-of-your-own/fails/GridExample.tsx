import React from 'react'
import { RuntimeHost, useRuntime } from '@talxis/base-controls'
import { DefaultButton, Stack, Text, Toggle } from '@fluentui/react'
import { forecastService } from './forecast'
import { ForecastRuntime } from './ForecastRuntime'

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
    const [isDown, setIsDown] = React.useState(forecastService.isDown)

    const onChange = (checked: boolean) => {
        forecastService.isDown = checked
        setIsDown(checked)
    }

    return <Stack tokens={{ childrenGap: 12 }}>
        <Toggle label='The forecast service is down' inlineLabel checked={isDown} onChange={(_, checked) => onChange(!!checked)} />
        <div style={{ minHeight: 200 }}>
            <RuntimeHost createRuntime={() => new ForecastRuntime('krakow')}>
                <Forecast />
            </RuntimeHost>
        </div>
    </Stack>
}
