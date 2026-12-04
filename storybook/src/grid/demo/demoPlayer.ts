/**
 * Where a demo acts: `cell:<text in the row>/<column name>`, `header:<column name>`, `row:<text in the row>`,
 * `text:<visible text>` (also found in callouts and menus outside the preview), or a CSS selector.
 */
export type IDemoTarget = string

export type IDemoAction = 'click' | 'doubleClick' | 'hover' | 'type' | 'press' | 'drag' | 'show'

export interface IDemoStep {
    /** The caption while the step runs: what the viewer is about to see. */
    say: string
    /** `show` only points at the target; `type` replaces the focused input's text; `press` sends a key. */
    do?: IDemoAction
    target?: IDemoTarget
    /** The text typed, or the key pressed: `Enter`, `Escape`, `Tab`, `ArrowDown`, `Delete`. */
    text?: string
    /** How far a drag moves, in pixels. */
    by?: { x: number; y: number }
    /** How long the caption stays after the action, in milliseconds. */
    pause?: number
}

/** A mark drawn on the preview as soon as it renders, so the feature is seen before anything is read. */
export interface IDemoHighlight {
    target: IDemoTarget
    label: string
}

/** What an example shows by itself: highlights at once, and steps the viewer can play. */
export interface IExampleDemo {
    highlights?: IDemoHighlight[]
    steps?: IDemoStep[]
}

export interface IDemoFrame {
    cursor?: { x: number; y: number; pressed: boolean }
    step?: number
    caption?: string
}

export interface IDemoPlayParameters {
    root: HTMLElement
    steps: IDemoStep[]
    signal: AbortSignal
    onFrame: (frame: IDemoFrame) => void
}

const CURSOR_TRAVEL = 650
const DEFAULT_PAUSE = 1500
const TARGET_TIMEOUT = 5000

const KEY_CODES: Record<string, number> = { Enter: 13, Escape: 27, Tab: 9, ArrowDown: 40, ArrowUp: 38, ArrowLeft: 37, ArrowRight: 39, Delete: 46, Backspace: 8, ' ': 32 }

const sleep = (ms: number, signal: AbortSignal) => new Promise<void>((resolve, reject) => {
    if (signal.aborted) {
        return reject(new DOMException('Stopped', 'AbortError'))
    }
    const timeout = window.setTimeout(resolve, ms)
    signal.addEventListener('abort', () => {
        window.clearTimeout(timeout)
        reject(new DOMException('Stopped', 'AbortError'))
    }, { once: true })
})

const isVisible = (element: Element) => element.getClientRects().length > 0 && getComputedStyle(element).visibility !== 'hidden'

const textOf = (element: Element) => (element.textContent ?? '').replace(/\s+/g, ' ').trim()

const areaOf = (element: Element) => {
    const rect = element.getBoundingClientRect()
    return rect.width * rect.height
}

const smallest = (elements: Element[]) => elements.filter(isVisible).sort((a, b) => areaOf(a) - areaOf(b))[0] as HTMLElement | undefined

const findRow = (root: HTMLElement, text: string) => {
    const cell = smallest([...root.querySelectorAll('.ag-cell')].filter(cell => textOf(cell).includes(text)))
    return cell?.closest<HTMLElement>('.ag-row') ?? undefined
}

const findText = (scope: ParentNode, text: string) => {
    const all = [...scope.querySelectorAll('*')].filter(element => element.children.length === 0 || ['BUTTON', 'A', 'LABEL'].includes(element.tagName))
    const exact = smallest(all.filter(element => textOf(element) === text))
    const element = exact ?? smallest(all.filter(element => textOf(element).includes(text)))
    return element?.closest<HTMLElement>('button, a, [role=menuitem], [role=option], [role=tab], [role=checkbox], label') ?? element
}

/** The element a target names, or `undefined` while it is not drawn. */
export const findDemoTarget = (root: HTMLElement, target: IDemoTarget): HTMLElement | undefined => {
    const [kind, ...rest] = target.split(':')
    const value = rest.join(':')
    switch (kind) {
        case 'cell': {
            const [rowText, column] = value.split('/')
            const row = findRow(root, rowText)
            const id = row?.getAttribute('row-id')
            if (!row || !column) {
                return row
            }
            const rows = id ? [...root.querySelectorAll(`.ag-row[row-id="${CSS.escape(id)}"]`)] : [row]
            return smallest(rows.map(candidate => candidate.querySelector(`.ag-cell[col-id="${CSS.escape(column)}"]`)).filter(Boolean) as Element[])
        }
        case 'row':
            return findRow(root, value)
        case 'header':
            return smallest([...root.querySelectorAll(`.ag-header-cell[col-id="${CSS.escape(value)}"]`)])
        case 'text':
            return findText(root, value) ?? findText(document, value)
        default:
            return smallest([...root.querySelectorAll(target)]) ?? smallest([...document.querySelectorAll(target)])
    }
}

const waitForTarget = async (root: HTMLElement, target: IDemoTarget, signal: AbortSignal) => {
    const deadline = Date.now() + TARGET_TIMEOUT
    while (Date.now() < deadline) {
        const element = findDemoTarget(root, target)
        if (element) {
            return element
        }
        await sleep(100, signal)
    }
    throw new Error(`The demo could not find ${target}.`)
}

const centerOf = (element: HTMLElement) => {
    const rect = element.getBoundingClientRect()
    return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 }
}

const isInView = (element: HTMLElement) => {
    const rect = element.getBoundingClientRect()
    return rect.top >= 0 && rect.bottom <= window.innerHeight
}

const mouse = (type: string, point: { x: number; y: number }, extra: MouseEventInit = {}) => {
    const element = document.elementFromPoint(point.x, point.y) ?? document.body
    const init = { bubbles: true, cancelable: true, composed: true, view: window, clientX: point.x, clientY: point.y, button: 0, ...extra }
    const isPointer = type.startsWith('pointer')
    return element.dispatchEvent(isPointer ? new PointerEvent(type, { ...init, pointerId: 1, pointerType: 'mouse', isPrimary: true }) : new MouseEvent(type, init))
}

const hover = (point: { x: number; y: number }) => {
    for (const type of ['pointerover', 'pointerenter', 'mouseover', 'mouseenter', 'pointermove', 'mousemove']) {
        mouse(type, point)
    }
}

const press = (point: { x: number; y: number }, detail: number) => {
    mouse('pointerdown', point, { buttons: 1, detail })
    const isDefault = mouse('mousedown', point, { buttons: 1, detail })
    const element = document.elementFromPoint(point.x, point.y)
    if (isDefault) {
        element?.closest<HTMLElement>('input, textarea, select, button, a[href], [tabindex]')?.focus()
    }
    mouse('pointerup', point, { detail })
    mouse('mouseup', point, { detail })
    mouse('click', point, { detail })
}

const key = (target: EventTarget, type: 'keydown' | 'keyup', name: string) => target.dispatchEvent(new KeyboardEvent(type, {
    key: name,
    code: name.length === 1 ? `Key${name.toUpperCase()}` : name,
    keyCode: KEY_CODES[name] ?? name.toUpperCase().charCodeAt(0),
    which: KEY_CODES[name] ?? name.toUpperCase().charCodeAt(0),
    bubbles: true,
    cancelable: true,
    composed: true,
}))

const setNativeValue = (input: HTMLInputElement | HTMLTextAreaElement, value: string) => {
    const prototype = input instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype
    Object.getOwnPropertyDescriptor(prototype, 'value')!.set!.call(input, value)
    input.dispatchEvent(new Event('input', { bubbles: true }))
}

const type = async (text: string, signal: AbortSignal) => {
    const input = document.activeElement
    if (!(input instanceof HTMLInputElement || input instanceof HTMLTextAreaElement)) {
        throw new Error('The demo has no input to type into: double-click a cell or click a field first.')
    }
    setNativeValue(input, '')
    for (const character of text) {
        key(input, 'keydown', character)
        setNativeValue(input, input.value + character)
        key(input, 'keyup', character)
        await sleep(70, signal)
    }
}

/** Plays a demo's steps on the live preview, moving the cursor and sending the events a user would. */
export const playDemo = async (parameters: IDemoPlayParameters) => {
    const { root, steps, signal, onFrame } = parameters
    let cursor = (() => {
        const rect = root.getBoundingClientRect()
        return { x: rect.left + rect.width / 2, y: Math.max(rect.top + 40, 40) }
    })()
    onFrame({ cursor: { ...cursor, pressed: false } })
    for (const [index, step] of steps.entries()) {
        onFrame({ step: index, caption: step.say })
        if (step.target) {
            const element = await waitForTarget(root, step.target, signal)
            if (!isInView(element)) {
                element.scrollIntoView({ block: 'center', behavior: 'smooth' })
                await sleep(450, signal)
            }
            cursor = centerOf(element)
            onFrame({ cursor: { ...cursor, pressed: false } })
            await sleep(CURSOR_TRAVEL, signal)
            hover(cursor)
        }
        switch (step.do) {
            case 'click':
            case 'doubleClick':
                onFrame({ cursor: { ...cursor, pressed: true } })
                press(cursor, 1)
                if (step.do === 'doubleClick') {
                    await sleep(60, signal)
                    press(cursor, 2)
                    mouse('dblclick', cursor, { detail: 2 })
                }
                await sleep(160, signal)
                onFrame({ cursor: { ...cursor, pressed: false } })
                break
            case 'type':
                await sleep(250, signal)
                await type(step.text ?? '', signal)
                break
            case 'press': {
                const target = document.activeElement ?? document.body
                key(target, 'keydown', step.text ?? 'Enter')
                key(target, 'keyup', step.text ?? 'Enter')
                break
            }
            case 'drag': {
                const by = step.by ?? { x: 0, y: 0 }
                onFrame({ cursor: { ...cursor, pressed: true } })
                mouse('pointerdown', cursor, { buttons: 1 })
                mouse('mousedown', cursor, { buttons: 1 })
                const start = cursor
                for (let frame = 1; frame <= 12; frame++) {
                    cursor = { x: start.x + by.x * frame / 12, y: start.y + by.y * frame / 12 }
                    onFrame({ cursor: { ...cursor, pressed: true } })
                    mouse('pointermove', cursor, { buttons: 1 })
                    mouse('mousemove', cursor, { buttons: 1 })
                    await sleep(40, signal)
                }
                mouse('pointerup', cursor)
                mouse('mouseup', cursor)
                onFrame({ cursor: { ...cursor, pressed: false } })
                break
            }
        }
        await sleep(step.pause ?? DEFAULT_PAUSE, signal)
    }
}
