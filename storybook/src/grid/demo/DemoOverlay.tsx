import React from 'react'
import ReactDOM from 'react-dom'
import { ITheme, keyframes, mergeStyleSets, ProgressIndicator, useTheme } from '@fluentui/react'
import { NotificationMessageBar } from '@talxis/base-controls'
import { DEMO_OVERLAY_ATTRIBUTE, findDemoTarget, IDemoFrame, IDemoHighlight } from './demoPlayer'

const ripple = keyframes({
    from: { transform: 'translate(-50%, -50%) scale(0.3)', opacity: 0.9 },
    to: { transform: 'translate(-50%, -50%) scale(1.6)', opacity: 0 },
})

const slideIn = keyframes({
    from: { transform: 'translateY(-6px)', opacity: 0 },
    to: { transform: 'translateY(0)', opacity: 1 },
})

const getStyles = (theme: ITheme) => mergeStyleSets({
    cursor: {
        position: 'fixed',
        left: 0,
        top: 0,
        zIndex: 1000001,
        pointerEvents: 'none',
        transformOrigin: '4px 2px',
        transition: 'transform 650ms cubic-bezier(0.22, 1, 0.36, 1)',
        filter: 'drop-shadow(0 2px 3px rgba(0, 0, 0, 0.35))',
    },
    ripple: {
        position: 'absolute',
        left: 4,
        top: 2,
        width: 36,
        height: 36,
        borderRadius: '50%',
        border: `3px solid ${theme.palette.themePrimary}`,
        transform: 'translate(-50%, -50%)',
        opacity: 0,
        animation: `${ripple} 450ms ease-out`,
    },
    highlight: {
        position: 'fixed',
        zIndex: 999999,
        pointerEvents: 'none',
        borderRadius: theme.effects.roundedCorner2,
        border: `2px solid ${theme.palette.themePrimary}`,
    },
    label: {
        position: 'absolute',
        left: -2,
        bottom: '100%',
        marginBottom: 4,
        padding: '2px 8px',
        borderRadius: theme.effects.roundedCorner2,
        whiteSpace: 'nowrap',
        ...theme.fonts.small,
        fontWeight: 600,
        color: theme.palette.white,
        background: theme.palette.themePrimary,
    },
    caption: {
        marginBottom: 8,
        animation: `${slideIn} 250ms ease-out`,
    },
})

const useStyles = () => {
    const theme = useTheme()
    return React.useMemo(() => getStyles(theme), [theme])
}

export interface IDemoCursorProps {
    frame: IDemoFrame
}

/** The pointer a playing demo moves. */
export const DemoCursor = (props: IDemoCursorProps) => {
    const styles = useStyles()
    const [clicks, setClicks] = React.useState(0)
    const cursor = props.frame.cursor
    React.useEffect(() => {
        if (cursor?.pressed) {
            setClicks(count => count + 1)
        }
    }, [cursor?.pressed])
    if (!cursor) {
        return null
    }
    return ReactDOM.createPortal(<div {...{ [DEMO_OVERLAY_ATTRIBUTE]: '' }} className={styles.cursor} style={{ transform: `translate(${cursor.x - 4}px, ${cursor.y - 2}px) scale(${cursor.pressed ? 0.85 : 1})` }}>
        {clicks > 0 && <div key={clicks} className={styles.ripple} />}
        <svg width='26' height='30' viewBox='0 0 26 30'>
            <path d='M3 2 L3 24 L9 18.5 L13 27 L17 25.2 L13 16.8 L21 16.8 Z' fill='#ffffff' stroke='#201f1e' strokeWidth='1.6' strokeLinejoin='round' />
        </svg>
    </div>, document.body)
}

export interface IDemoHighlightsProps {
    root: HTMLElement | null
    highlights: IDemoHighlight[]
    hidden: boolean
}

interface IPlacedHighlight {
    label: string
    rect: DOMRect
}

const isInside = (rect: DOMRect, bounds: DOMRect) => rect.bottom > bounds.top && rect.top < bounds.bottom && rect.right > bounds.left && rect.left < bounds.right

const isSamePlacement = (a: IPlacedHighlight[], b: IPlacedHighlight[]) => a.length === b.length && a.every((item, index) => {
    const other = b[index]
    return item.label === other.label && item.rect.left === other.rect.left && item.rect.top === other.rect.top && item.rect.width === other.rect.width && item.rect.height === other.rect.height
})

/** Rings with a label around what an example is about, drawn while its demo plays. */
export const DemoHighlights = (props: IDemoHighlightsProps) => {
    const styles = useStyles()
    const [placed, setPlaced] = React.useState<IPlacedHighlight[]>([])

    React.useEffect(() => {
        const root = props.root
        if (!root || props.hidden || props.highlights.length === 0) {
            setPlaced([])
            return
        }
        const place = () => {
            const bounds = root.getBoundingClientRect()
            const next = props.highlights.flatMap(highlight => {
                const rect = findDemoTarget(root, highlight.target)?.getBoundingClientRect()
                return rect && rect.width > 0 && isInside(rect, bounds) ? [{ label: highlight.label, rect }] : []
            })
            setPlaced(previous => isSamePlacement(previous, next) ? previous : next)
        }
        place()
        const interval = window.setInterval(place, 250)
        window.addEventListener('scroll', place, { capture: true, passive: true })
        return () => {
            window.clearInterval(interval)
            window.removeEventListener('scroll', place, { capture: true })
        }
    }, [props.root, props.highlights, props.hidden])

    return ReactDOM.createPortal(<>
        {placed.map(({ label, rect }) => <div key={label} {...{ [DEMO_OVERLAY_ATTRIBUTE]: '' }} className={styles.highlight} style={{ left: rect.left - 3, top: rect.top - 3, width: rect.width + 2, height: rect.height + 2 }}>
            <span className={styles.label}>{label}</span>
        </div>)}
    </>, document.body)
}

const escapeHtml = (text: string) => text.replace(/[&<>"]/g, char => `&#${char.charCodeAt(0)};`)

export interface IDemoCaptionProps {
    caption: string
    step: number
    total: number
    error?: string
    /** Closes the error. */
    onDismiss: () => void
}

/** What a playing demo is doing, above the preview. */
export const DemoCaption = (props: IDemoCaptionProps) => {
    const styles = useStyles()
    return <div {...{ [DEMO_OVERLAY_ATTRIBUTE]: '' }} className={styles.caption} role='status' aria-live='polite'>
        <NotificationMessageBar.Root messages={[props.error
            ? { id: 'demo', level: 'ERROR', text: escapeHtml(props.error), onDismiss: props.onDismiss }
            : { id: 'demo', level: 'INFO', text: escapeHtml(props.caption) }]} />
        {!props.error && <ProgressIndicator percentComplete={(props.step + 1) / Math.max(props.total, 1)} />}
    </div>
}
