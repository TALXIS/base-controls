import React from 'react'
import { Card, RuntimeHost, useRuntime } from '@talxis/base-controls'
import { Icon, Stack, Text, Toggle, useTheme } from '@fluentui/react'
import { trackingService } from './tracking'
import { ParcelRuntime } from './ParcelRuntime'

const Timeline = () => {
    const runtime = useRuntime<ParcelRuntime>()
    const theme = useTheme()
    return <Stack tokens={{ childrenGap: 14 }}>
        {runtime.getEvents().map(event => <Stack key={event.text} horizontal verticalAlign='center' tokens={{ childrenGap: 12 }}>
            <Icon iconName={event.isDone ? 'CompletedSolid' : 'CircleRing'} style={{ fontSize: 20, color: event.isDone ? theme.palette.green : theme.palette.neutralTertiary }} />
            <Stack grow>
                <Text style={{ fontWeight: 600 }}>{event.text}</Text>
                <Text variant='small' style={{ color: theme.semanticColors.bodySubtext }}>{event.place}</Text>
            </Stack>
            <Text variant='small'>{event.time}</Text>
        </Stack>)}
    </Stack>
}

const GridExample = () => {
    const [isOnline, setIsOnline] = React.useState(trackingService.isOnline)

    const onChange = (checked: boolean) => {
        trackingService.isOnline = checked
        setIsOnline(checked)
    }

    return <Card>
        <Card.Header>
            <Card.Header.Start>
                <Card.Title>Parcel PX-48213</Card.Title>
            </Card.Header.Start>
            <Card.Header.End>
                <Toggle label='Service online' inlineLabel checked={isOnline} onChange={(_, checked) => onChange(!!checked)} styles={{ root: { margin: 0 } }} />
            </Card.Header.End>
        </Card.Header>
        <Card.Body>
            <div style={{ height: 250 }}>
                <RuntimeHost createRuntime={() => new ParcelRuntime('PX-48213')}>
                    <Timeline />
                </RuntimeHost>
            </div>
        </Card.Body>
    </Card>
}
