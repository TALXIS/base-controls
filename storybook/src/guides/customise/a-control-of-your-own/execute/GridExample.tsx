import React from 'react'
import { RuntimeHost, RuntimeNotificationBar, useRuntime } from '@talxis/base-controls'
import { Checkbox, PrimaryButton, Stack, Text } from '@fluentui/react'
import { forecastService } from './forecast'
import { ForecastRuntime } from './ForecastRuntime'

const Forecast = () => {
    const runtime = useRuntime<ForecastRuntime>()
    const forecast = runtime.getForecast()
    return <Stack tokens={{ childrenGap: 8 }} horizontalAlign='start' style={{ padding: 12 }}>
        <RuntimeNotificationBar />
        <Text variant='xLarge'>About {forecast.visitorsPerDay} visitors a day</Text>
        <Text>Busiest on {forecast.busiestDay}.</Text>
        <PrimaryButton text='Send to Marta Nowak' iconProps={{ iconName: 'Send' }} onClick={() => runtime.send('Marta Nowak')} />
    </Stack>
}

const GridExample = () => {
    const [isRefused, setIsRefused] = React.useState(forecastService.isSendingRefused)

    const onChange = (checked: boolean) => {
        forecastService.isSendingRefused = checked
        setIsRefused(checked)
    }

    return <Stack tokens={{ childrenGap: 12 }}>
        <Checkbox label='The store refuses the forecast' checked={isRefused} onChange={(_, checked) => onChange(!!checked)} />
        <div style={{ minHeight: 220 }}>
            <RuntimeHost createRuntime={() => new ForecastRuntime()}>
                <Forecast />
            </RuntimeHost>
        </div>
    </Stack>
}
