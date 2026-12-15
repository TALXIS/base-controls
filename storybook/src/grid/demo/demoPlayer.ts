/**
 * Where a demo acts: `cell:<text in the row>/<column name>`, `header:<column name>`, `row:<text in the row>`,
 * `field:<label>` (the input of the field with that label),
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
    /** The text typed, or the key pressed, with any modifiers: `Enter`, `Escape`, `Control+C`, `Shift+ArrowDown`. */
    text?: string
    /** How far a drag moves, in pixels. */
    by?: { x: number; y: number }
    /** The key held down during a drag. */
    hold?: 'Alt'
    /** How long the caption stays after the action, in milliseconds. */
    pause?: number
}

/** A mark drawn on the preview while its demo plays. */
export interface IDemoHighlight {
    target: IDemoTarget
    label: string
}

/** The steps a viewer can play on an example, and the marks drawn while they play. */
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
const TARGET_TIMEOUT = 12000
const REVEAL_INTERVAL = 600

/** Marks what the demo draws itself, so a target never resolves to it. */
export const DEMO_OVERLAY_ATTRIBUTE = 'data-demo-overlay'

//Fluent portals callouts, menus, panels and dialogs into layers
const LAYER_SELECTOR = '.ms-Layer'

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

const isVisible = (element: Element) => element.getClientRects().length > 0 && getComputedStyle(element).visibility !== 'hidden' && !element.closest(`[${DEMO_OVERLAY_ATTRIBUTE}]`)

const layersOf = () => [...document.querySelectorAll<HTMLElement>(LAYER_SELECTOR)]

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

const findInScope = (scope: HTMLElement, kind: string, value: string, target: IDemoTarget): HTMLElement | undefined => {
    switch (kind) {
        case 'cell': {
            const [rowText, column] = value.split('/')
            const row = findRow(scope, rowText)
            const id = row?.getAttribute('row-id')
            if (!row || !column) {
                return row
            }
            const rows = id ? [...scope.querySelectorAll(`.ag-row[row-id="${CSS.escape(id)}"]`)] : [row]
            return smallest(rows.map(candidate => candidate.querySelector(`.ag-cell[col-id="${CSS.escape(column)}"]`)).filter(Boolean) as Element[])
        }
        case 'row':
            return findRow(scope, value)
        case 'header':
            return smallest([...scope.querySelectorAll(`.ag-header-cell[col-id="${CSS.escape(value)}"]`)])
        case 'text':
            return findText(scope, value)
        case 'field':
            return findField(scope, value)
        default:
            return smallest([...scope.querySelectorAll(target)])
    }
}

const INPUT_SELECTOR = 'input:not([type=hidden]), textarea, [role=combobox], [role=checkbox], [role=switch], button'

const findField = (scope: HTMLElement, label: string) => {
    const labels = [...scope.querySelectorAll('label, span, div')].filter(element => element.children.length === 0 && textOf(element) === label && isVisible(element))
    for (const element of labels) {
        let ancestor = element.parentElement
        while (ancestor && ancestor !== scope.parentElement) {
            const inputs = [...ancestor.querySelectorAll<HTMLElement>(INPUT_SELECTOR)].filter(isVisible)
            if (inputs.length) {
                return inputs[0]
            }
            ancestor = ancestor.parentElement
        }
    }
    return undefined
}

/** The element a target names in the preview or an open callout, panel or menu; `undefined` while it is not drawn. */
export const findDemoTarget = (root: HTMLElement, target: IDemoTarget): HTMLElement | undefined => {
    const separator = target.indexOf(':')
    const kind = separator > 0 ? target.slice(0, separator) : ''
    const isKnownKind = ['cell', 'row', 'header', 'text', 'field'].includes(kind)
    const value = isKnownKind ? target.slice(separator + 1) : target
    for (const scope of [root, ...layersOf()]) {
        const element = findInScope(scope, isKnownKind ? kind : '', value, target)
        if (element) {
            return element
        }
    }
    return undefined
}

//AG Grid draws only the rows and columns in view, so a missing cell may be scrolled away
const revealGridTarget = (root: HTMLElement, attempt: number) => {
    for (const viewport of [root, ...layersOf()].flatMap(scope => [...scope.querySelectorAll<HTMLElement>('.ag-body-viewport, .ag-center-cols-viewport, .ag-body-horizontal-scroll-viewport')])) {
        const isHorizontal = !viewport.classList.contains('ag-body-viewport')
        const [size, page] = isHorizontal ? [viewport.scrollWidth, viewport.clientWidth] : [viewport.scrollHeight, viewport.clientHeight]
        if (size <= page) {
            continue
        }
        const pages = Math.ceil(size / Math.max(page * 0.8, 1))
        const offset = (attempt % (pages + 1)) * page * 0.8
        if (isHorizontal) {
            viewport.scrollLeft = offset
        }
        else {
            viewport.scrollTop = offset
        }
    }
}

const waitForTarget = async (root: HTMLElement, target: IDemoTarget, signal: AbortSignal) => {
    const start = Date.now()
    const isGridTarget = /^(cell|row|header):/.test(target)
    let attempt = 0
    while (Date.now() - start < TARGET_TIMEOUT) {
        const element = findDemoTarget(root, target)
        if (element) {
            return element
        }
        if (isGridTarget && Date.now() - start > REVEAL_INTERVAL * (attempt + 1)) {
            revealGridTarget(root, ++attempt)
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
    if (rect.top < 0 || rect.bottom > window.innerHeight || rect.left < 0 || rect.right > window.innerWidth) {
        return false
    }
    const { x, y } = centerOf(element)
    const hit = document.elementFromPoint(x, y)
    return !!hit && (element.contains(hit) || hit.contains(element) || !!hit.closest(`[${DEMO_OVERLAY_ATTRIBUTE}]`))
}

const DEMO_POINTER_ID = 1

let capturedElement: Element | null = null

const mouse = (type: string, point: { x: number; y: number }, extra: MouseEventInit = {}) => {
    const isPointer = type.startsWith('pointer')
    const element = (isPointer && capturedElement) || document.elementFromPoint(point.x, point.y) || document.body
    const init = { bubbles: true, cancelable: true, composed: true, view: window, clientX: point.x, clientY: point.y, button: 0, ...extra }
    return element.dispatchEvent(isPointer ? new PointerEvent(type, { ...init, pointerId: DEMO_POINTER_ID, pointerType: 'mouse', isPrimary: true }) : new MouseEvent(type, init))
}

//the browser will not capture a pointer it never saw pressed
const emulatePointerCapture = () => {
    const { setPointerCapture, releasePointerCapture } = Element.prototype
    Element.prototype.setPointerCapture = function (this: Element, pointerId: number) {
        if (pointerId !== DEMO_POINTER_ID) {
            return setPointerCapture.call(this, pointerId)
        }
        capturedElement = this
    }
    Element.prototype.releasePointerCapture = function (this: Element, pointerId: number) {
        if (pointerId !== DEMO_POINTER_ID) {
            return releasePointerCapture.call(this, pointerId)
        }
        capturedElement = null
    }
    return () => {
        Element.prototype.setPointerCapture = setPointerCapture
        Element.prototype.releasePointerCapture = releasePointerCapture
        capturedElement = null
    }
}

let hoveredElement: Element | null = null

const leave = (element: Element, relatedTarget: Element | null, point: { x: number; y: number }) => {
    const init = { cancelable: true, composed: true, view: window, clientX: point.x, clientY: point.y, relatedTarget }
    const pointer = { pointerId: DEMO_POINTER_ID, pointerType: 'mouse', isPrimary: true }
    element.dispatchEvent(new PointerEvent('pointerout', { ...init, ...pointer, bubbles: true }))
    element.dispatchEvent(new PointerEvent('pointerleave', { ...init, ...pointer, bubbles: false }))
    element.dispatchEvent(new MouseEvent('mouseout', { ...init, bubbles: true }))
    element.dispatchEvent(new MouseEvent('mouseleave', { ...init, bubbles: false }))
}

const hover = (point: { x: number; y: number }) => {
    const element = document.elementFromPoint(point.x, point.y)
    if (hoveredElement && hoveredElement !== element && hoveredElement.isConnected) {
        leave(hoveredElement, element, point)
    }
    hoveredElement = element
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

const key = (target: EventTarget, type: 'keydown' | 'keyup', combination: string) => {
    const parts = combination.length > 1 ? combination.split('+') : [combination]
    const name = parts.pop()!
    return target.dispatchEvent(new KeyboardEvent(type, {
        key: name,
        code: name.length === 1 ? `Key${name.toUpperCase()}` : name,
        keyCode: KEY_CODES[name] ?? name.toUpperCase().charCodeAt(0),
        which: KEY_CODES[name] ?? name.toUpperCase().charCodeAt(0),
        ctrlKey: parts.includes('Control'),
        shiftKey: parts.includes('Shift'),
        altKey: parts.includes('Alt'),
        metaKey: parts.includes('Meta'),
        bubbles: true,
        cancelable: true,
        composed: true,
    }))
}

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
    hoveredElement = null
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
                element.scrollIntoView({ block: 'center', inline: 'nearest', behavior: 'smooth' })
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
                const modifiers = { altKey: step.hold === 'Alt' }
                const restoreCapture = emulatePointerCapture()
                try {
                    onFrame({ cursor: { ...cursor, pressed: true } })
                    mouse('pointerdown', cursor, { buttons: 1, ...modifiers })
                    mouse('mousedown', cursor, { buttons: 1, ...modifiers })
                    const start = cursor
                    for (let frame = 1; frame <= 12; frame++) {
                        cursor = { x: start.x + by.x * frame / 12, y: start.y + by.y * frame / 12 }
                        onFrame({ cursor: { ...cursor, pressed: true } })
                        mouse('pointermove', cursor, { buttons: 1, ...modifiers })
                        mouse('mousemove', cursor, { buttons: 1, ...modifiers })
                        await sleep(40, signal)
                    }
                    mouse('pointerup', cursor, modifiers)
                    mouse('mouseup', cursor, modifiers)
                }
                finally {
                    restoreCapture()
                }
                onFrame({ cursor: { ...cursor, pressed: false } })
                break
            }
        }
        await sleep(step.pause ?? DEFAULT_PAUSE, signal)
    }
}
