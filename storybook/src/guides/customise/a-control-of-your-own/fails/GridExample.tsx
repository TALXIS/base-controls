import React from 'react'
import { Card, RuntimeHost, usePcfContext, useRuntime } from '@talxis/base-controls'
import { ActivityItem, Icon, Stack, Toggle } from '@fluentui/react'
import { trackingService } from './tracking'
import { ParcelRuntime } from './ParcelRuntime'

const Timeline = () => {
    const runtime = useRuntime<ParcelRuntime>()
    const { formatting } = usePcfContext()
    return <Stack tokens={{ childrenGap: 16 }}>
        {runtime.getEvents().map(event => <ActivityItem
            key={event.text}
            activityIcon={<Icon iconName={event.isDone ? 'CompletedSolid' : 'CircleRing'} />}
            activityDescription={`${event.text}, ${event.place}`}
            timeStamp={event.isDone ? formatting.formatDateShort(event.time, true) : `Expected by ${formatting.formatDateShort(event.time, true)}`} />)}
    </Stack>
}

const GridExample = () => {
    const [isOnline, setIsOnline] = React.useState(trackingService.isOnline)

    const onChange = (checked: boolean) => {
        trackingService.isOnline = checked
        setIsOnline(checked)
    }

    return <Card.Root>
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
                <RuntimeHost.Root createRuntime={() => new ParcelRuntime('PX-48213')}>
                    <Timeline />
                </RuntimeHost.Root>
            </div>
        </Card.Body>
    </Card.Root>
}
