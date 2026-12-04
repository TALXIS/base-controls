/// <reference types="vite/client" />
import React from 'react'
import { mergeStyles } from '@fluentui/react'
import { IsolatedFrameScript } from '@talxis/base-controls'
import type { IGridExampleFile } from '../grid/GridLivePreview'

//a build emits the entry under a fixed name
const FRAME_ENTRY: IsolatedFrameScript = {
    src: import.meta.env.DEV ? import.meta.url.replace(/[^/]*$/, 'frameEntry.ts') : `${import.meta.env.BASE_URL}isolated-frame-entry.js`,
    type: 'module',
}

/** Fired on a frame's iframe element once the frame has run the example's files. */
export const SANDBOX_FRAME_LOADED_EVENT = 'sandboxframeloaded'

const FRAME_LOAD_TIMEOUT = 45000

const PLACEHOLDER_CLASS = mergeStyles({ minHeight: 320 })

/** What a frame loads to run a live example: the docs' bundle, then the example's own files. */
export const createSandboxFrameScripts = (files: IGridExampleFile[]): IsolatedFrameScript[] => {
    const run = new Blob([`window.__runSandboxFiles(${JSON.stringify(files)})`], { type: 'text/javascript' })
    return [FRAME_ENTRY, { src: URL.createObjectURL(run), type: 'module' }]
}

interface IWaitingExample {
    root: HTMLElement
    start: () => Promise<void>
}

//in development each frame fetches every module of the bundle
const waiting = new Set<IWaitingExample>()
let isLoading = false

const getDistanceFromView = (element: HTMLElement) => {
    const rect = element.getBoundingClientRect()
    return Math.max(0, rect.top - window.innerHeight, -rect.bottom)
}

const loadNext = () => {
    if (isLoading || !waiting.size) {
        return
    }
    const next = [...waiting].sort((a, b) => getDistanceFromView(a.root) - getDistanceFromView(b.root))[0]
    waiting.delete(next)
    isLoading = true
    next.start().then(() => {
        isLoading = false
        loadNext()
    })
}

const waitForFrames = (root: HTMLElement, signal: AbortSignal) => new Promise<void>(resolve => {
    const loaded = new Set<EventTarget>()
    const onLoaded = (event: Event) => {
        loaded.add(event.target!)
        if ([...root.querySelectorAll('iframe')].every(iframe => loaded.has(iframe))) {
            resolve()
        }
    }
    root.addEventListener(SANDBOX_FRAME_LOADED_EVENT, onLoaded, { signal })
    signal.addEventListener('abort', () => resolve())
    window.setTimeout(resolve, FRAME_LOAD_TIMEOUT)
})

/** Draws a live example that runs isolated frames once it is near the view, one example at a time, nearest first. */
export const SandboxFrameGate = (props: { children: React.ReactNode }) => {
    const rootRef = React.useRef<HTMLDivElement>(null)
    const [isTurn, setIsTurn] = React.useState(false)

    React.useEffect(() => {
        const root = rootRef.current!
        const lifetime = new AbortController()
        const example: IWaitingExample = {
            root,
            start: () => {
                setIsTurn(true)
                return waitForFrames(root, lifetime.signal)
            },
        }
        const observer = new IntersectionObserver(entries => {
            if (entries.some(entry => entry.isIntersecting)) {
                observer.disconnect()
                waiting.add(example)
                loadNext()
            }
        }, { rootMargin: '200px' })
        observer.observe(root)
        return () => {
            observer.disconnect()
            waiting.delete(example)
            lifetime.abort()
        }
    }, [])

    return <div ref={rootRef} className={isTurn ? undefined : PLACEHOLDER_CLASS}>{isTurn && props.children}</div>
}
