import React from 'react'
import dayjs from 'dayjs'
import { Card, ErrorHelper, ErrorMessageBar, IRuntimeHostComponents, LoadingBoundaryComponents, NotificationMessageBar, RuntimeHost, usePcfContext, useRerender, useRuntime } from '@talxis/base-controls'
import { DefaultButton, PrimaryButton, Stack, Toggle } from '@fluentui/react'
import { calendarService, ISlot } from './calendar'
import { RoomRuntime } from './RoomRuntime'

const COMPONENTS: Partial<IRuntimeHostComponents> = {
    placeholder: {
        onRenderText: props => LoadingBoundaryComponents.onRenderText({ ...props, text: 'Asking the room calendar…' }),
    },
    mountError: {
        onRender: props => <ErrorMessageBar title={props.title} onRetry={props.onRetry} />,
    },
    //in the card, in place of the error dialog
    executeError: {
        onRender: props => props.failures.length === 0 ? null : <div style={{ marginTop: 12 }}>
            <NotificationMessageBar messages={props.failures.map(failure => ({
                level: 'ERROR',
                text: `${failure.title} ${ErrorHelper.getMessageFromError(failure.error)}`,
                onDismiss: () => props.onDismiss(failure),
            }))} />
        </div>,
    },
}

const Slots = () => {
    const runtime = useRuntime<RoomRuntime>()
    const { formatting } = usePcfContext()
    const { rerender } = useRerender()

    const book = async (slot: ISlot) => {
        await runtime.book(slot)
        rerender()
    }

    return <Stack horizontal wrap tokens={{ childrenGap: 8 }}>
        {runtime.getSlots().map(slot => {
            const time = dayjs(slot.start).format(formatting.dateFormattingInfo.shortTimePattern)
            return slot === runtime.getBooked()
                ? <PrimaryButton key={time} text={time} iconProps={{ iconName: 'CheckMark' }} />
                : <DefaultButton key={time} text={time} iconProps={{ iconName: 'Clock' }} disabled={!slot.isFree} onClick={() => book(slot)} />
        })}
    </Stack>
}

const GridExample = () => {
    const [isOnline, setIsOnline] = React.useState(calendarService.isOnline)

    const onChange = (checked: boolean) => {
        calendarService.isOnline = checked
        setIsOnline(checked)
    }

    return <Card>
        <Card.Header>
            <Card.Header.Start>
                <Card.Title>Room Vltava, today</Card.Title>
            </Card.Header.Start>
            <Card.Header.End>
                <Toggle label='Calendar online' inlineLabel checked={isOnline} onChange={(_, checked) => onChange(!!checked)} styles={{ root: { margin: 0 } }} />
            </Card.Header.End>
        </Card.Header>
        <Card.Body>
            <div style={{ minHeight: 90 }}>
                <RuntimeHost createRuntime={() => new RoomRuntime()} components={COMPONENTS}>
                    <Slots />
                </RuntimeHost>
            </div>
        </Card.Body>
    </Card>
}
