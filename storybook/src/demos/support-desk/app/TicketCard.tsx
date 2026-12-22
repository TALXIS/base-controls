import React from 'react'
import { Card, Field, getSelectedOptions, useSurfaceMenuProps } from '@talxis/frontend'
import type { IRecord } from '@talxis/frontend/data'
import { IconButton, Link, mergeStyleSets, Text } from '@fluentui/react'

const styles = mergeStyleSets({
    card: { flexShrink: 0, cursor: 'grab', userSelect: 'none', touchAction: 'pan-y' },
    dragged: { position: 'relative', zIndex: 1, cursor: 'grabbing', opacity: 0.9 },
})

//a shorter move is a click
const DRAG_DISTANCE = 6

interface ITicketCardProps {
    ticket: IRecord
    /** The lanes the ticket can move to. */
    lanes: { Value: number; Label: string }[]
    onOpen: () => void
    onMove: (lane: number) => void
}

export const TicketCard = (props: ITicketCardProps) => {
    const { ticket } = props
    const startRef = React.useRef<{ x: number; y: number }>()
    const [offset, setOffset] = React.useState<{ x: number; y: number }>()
    const priority = getSelectedOptions(ticket.getValue('priority'), ticket.getField('priority').getColumn())[0]
    //the way to move a card without dragging
    const menuProps = useSurfaceMenuProps({
        items: props.lanes.map(lane => ({ key: `${lane.Value}`, text: `Move to ${lane.Label}`, onClick: () => props.onMove(lane.Value) })),
    })

    const onPointerDown = (event: React.PointerEvent) => {
        startRef.current = { x: event.clientX, y: event.clientY }
    }

    const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
        const start = startRef.current
        if (!start) {
            return
        }
        const next = { x: event.clientX - start.x, y: event.clientY - start.y }
        if (offset || Math.hypot(next.x, next.y) > DRAG_DISTANCE) {
            event.currentTarget.setPointerCapture(event.pointerId)
            setOffset(next)
        }
    }

    const stop = () => {
        startRef.current = undefined
        setOffset(undefined)
    }

    const onPointerUp = (event: React.PointerEvent) => {
        const lane = offset && document.elementsFromPoint(event.clientX, event.clientY).find(element => element.hasAttribute('data-lane'))
        stop()
        if (lane) {
            props.onMove(Number(lane.getAttribute('data-lane')))
        }
    }

    return <div
        className={offset ? `${styles.card} ${styles.dragged}` : styles.card}
        style={offset && { transform: `translate(${offset.x}px, ${offset.y}px)` }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={stop}>
        <Card.Root>
            <Card.Header>
                <Card.Header.Start>
                    <Card.Title><Link onClick={props.onOpen}>{ticket.getNamedReference().name}</Link></Card.Title>
                </Card.Header.Start>
                <Card.Header.End>
                    <IconButton iconProps={{ iconName: 'More' }} onRenderMenuIcon={() => null} menuProps={menuProps} title='Move the ticket' ariaLabel='Move the ticket' />
                </Card.Header.End>
            </Card.Header>
            <Card.Body>
                <Text block>{ticket.getFormattedValue('customer')}</Text>
            </Card.Body>
            <Card.Footer>
                <Card.Footer.Start>
                    {priority && <Field.OptionSet label={priority.label} color={priority.color} />}
                </Card.Footer.Start>
                <Card.Footer.End>
                    <Text>{ticket.getFormattedValue('due')}</Text>
                </Card.Footer.End>
            </Card.Footer>
        </Card.Root>
    </div>
}
