import type { IGridExampleFile } from '../grid/GridLivePreview'
import type { IAiKnowledgeTopic } from '../ai/aiPrompt'
import { toStoryId } from '../demos/demo'

/** The sidebar groups that hold guides, in their order. */
export const GUIDE_GROUPS = ['Fields', 'Controls', 'Customise'] as const

export type IGuideGroup = typeof GUIDE_GROUPS[number]

/** One live example on a guide page, with its own files. */
export interface IGuideSectionDefinition {
    title: string
    /** One or two sentences on what the example shows; `code` in backticks is set as code. */
    text: string
    /** The folder beside `guide.ts` that holds the example's files. */
    example: string
    /** Requests the AI assistant offers for this example. */
    suggestions?: string[]
}

/** What a `guide.ts` exports as `guide`. */
export interface IGuideDefinition {
    group: IGuideGroup
    title: string
    /** One or two sentences: what it is and when to use it. */
    lead: string
    /** A Fluent v8 icon name. */
    iconName: string
    /** What a consumer imports, such as `import { Grid } from '@talxis/base-controls'`. */
    imports: string
    sections: IGuideSectionDefinition[]
    /** The reference files the assistant reads. */
    knowledge: IAiKnowledgeTopic[]
    /** Titles of example apps that use it. */
    usedIn?: string[]
}

export interface IGuideSection extends IGuideSectionDefinition {
    files: IGridExampleFile[]
}

export interface IGuide extends Omit<IGuideDefinition, 'sections'> {
    /** The story id. */
    id: string
    /** The folder under `src/guides`, such as `controls/grid`. */
    folder: string
    sections: IGuideSection[]
}

const DEFINITIONS = import.meta.glob('./*/*/guide.ts', { import: 'guide', eager: true }) as Record<string, IGuideDefinition>
const SOURCES = import.meta.glob('./*/*/*/*.{ts,tsx}', { query: '?raw', import: 'default', eager: true }) as Record<string, string>
const ORDERS = import.meta.glob('./*/*/*/order.json', { import: 'default', eager: true }) as Record<string, string[]>

const ENTRY = 'GridExample.tsx'

/** An example's files: its `order.json` when it has one, else the entry and then the rest by name. */
const loadExample = (folder: string, example: string): IGridExampleFile[] => {
    const prefix = `./${folder}/${example}/`
    const names = Object.keys(SOURCES).filter(path => path.startsWith(prefix)).map(path => path.slice(prefix.length))
    const order = ORDERS[`${prefix}order.json`] ?? [ENTRY, ...names.filter(name => name !== ENTRY).sort()]
    return order.filter(name => names.includes(name)).map(name => ({ name, code: SOURCES[prefix + name] }))
}

/** Every guide, in the order of `GUIDE_ORDER`. */
export const GUIDE_ORDER: Record<IGuideGroup, string[]> = {
    Fields: ['Text', 'Number and currency', 'Date and time', 'Duration', 'Lookup', 'Option set', 'Multi-select option set', 'Two options'],
    Controls: ['Dataset control', 'Grid', 'Task grid and Gantt', 'Checklist', 'Form', 'Map', 'Ribbon'],
    Customise: ['Theming', 'Languages', 'Slots', 'Hooks', 'Modules', 'A control of your own'],
}

export const GUIDES: IGuide[] = Object.entries(DEFINITIONS)
    .map(([path, definition]) => {
        const folder = path.slice(2, -'/guide.ts'.length)
        return {
            ...definition,
            folder,
            id: toStoryId(`${definition.group}/${definition.title}`, definition.title),
            sections: definition.sections.map(section => ({ ...section, files: loadExample(folder, section.example) })),
        }
    })
    .sort((a, b) => GUIDE_GROUPS.indexOf(a.group) - GUIDE_GROUPS.indexOf(b.group) || GUIDE_ORDER[a.group].indexOf(a.title) - GUIDE_ORDER[b.group].indexOf(b.title))

/** The guide in a folder under `src/guides`, such as `controls/grid`. */
export const getGuide = (folder: string): IGuide => {
    const guide = GUIDES.find(candidate => candidate.folder === folder)
    if (!guide) {
        throw new Error(`There is no guide in src/guides/${folder}.`)
    }
    return guide
}
