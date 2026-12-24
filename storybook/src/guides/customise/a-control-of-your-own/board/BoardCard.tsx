import React from 'react'
import { Card } from '@talxis/frontend'
import { IRecord } from '@talxis/frontend/data'
import { IconButton, mergeStyleSets, Text } from '@fluentui/react'

const styles = mergeStyleSets({
    card: { position: 'relative', cursor: 'grab', userSelect: 'none', touchAction: 'pan-y' },
    dragged: { zIndex: 1, cursor: 'grabbing', opacity: 0.9 },
})

interface IBoardCardProps {
    record: IRecord
    onDrop: (lane: number) => void
    /** Left out in the last lane. */
    onMoveOn?: () => void
}

export const BoardCard = (props: IBoardCardProps) => {
    const { record } = props
    const [start, setStart] = React.useState<{ x: number; y: number }>()
    const [offset, setOffset] = React.useState({ x: 0, y: 0 })

    const dragHandlers: React.HTMLAttributes<HTMLDivElement> = {
        onPointerDown: event => {
            event.currentTarget.setPointerCapture(event.pointerId)
            setStart({ x: event.clientX, y: event.clientY })
        },
        onPointerMove: event => {
            if (start) {
                setOffset({ x: event.clientX - start.x, y: event.clientY - start.y })
            }
        },
        onPointerUp: event => {
            setStart(undefined)
            setOffset({ x: 0, y: 0 })
            const lane = document.elementsFromPoint(event.clientX, event.clientY).find(element => element.hasAttribute('data-lane'))
            if (lane) {
                props.onDrop(Number(lane.getAttribute('data-lane')))
            }
        },
    }

    return <div
        className={start ? `${styles.card} ${styles.dragged}` : styles.card}
        style={{ transform: `translate(${offset.x}px, ${offset.y}px)` }}
        {...dragHandlers}>
        <Card.Root>
            <Card.Header>
                <Card.Header.Start>
                    <Card.Title>{record.getNamedReference().name}</Card.Title>
                </Card.Header.Start>
                {props.onMoveOn && <Card.Header.End>
                    <IconButton iconProps={{ iconName: 'ChevronRight' }} title='Move on' ariaLabel='Move on' onPointerDown={event => event.stopPropagation()} onClick={props.onMoveOn} />
                </Card.Header.End>}
            </Card.Header>
            <Card.Body>
                <Text block>{record.getFormattedValue('customer')}</Text>
                <Text block>Promised for {record.getFormattedValue('promised')}</Text>
            </Card.Body>
        </Card.Root>
    </div>
}
