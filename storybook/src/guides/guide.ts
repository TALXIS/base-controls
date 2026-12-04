import type { IGridExampleFile } from '../grid/GridLivePreview'
import type { IAiKnowledgeTopic } from '../ai/aiPrompt'
import type { IExampleDemo } from '../grid/demo'
import { toStoryId } from '../demos/demo'

import { GUIDE_GROUPS, GUIDE_ORDER, GUIDE_SUBPAGES, IGuideGroup } from './order'

export { GUIDE_GROUPS, GUIDE_ORDER, GUIDE_SUBPAGES }
export type { IGuideGroup }

/** One live example on a guide page, with its own files. */
export interface IGuideSectionDefinition {
    title: string
    /** One or two sentences on what the example shows; `code` in backticks is set as code. */
    text: string
    /** The folder beside `guide.ts` that holds the example's files. */
    example: string
    /** Requests the AI assistant offers for this example. */
    suggestions?: string[]
    /** Marks the feature at once and plays it on request: see `grid/demo/demoPlayer.ts` for targets. */
    demo?: IExampleDemo
}

/** What a `guide.ts` exports as `guide`. */
export interface IGuideDefinition {
    group: IGuideGroup
    /** The title of the guide this one is a subpage of, in the same group. */
    parent?: string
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
    /** The story's title in the sidebar, such as `Controls/Grid/Editing`. */
    path: string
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



const OVERVIEW = 'Overview'

const getPath = (definition: IGuideDefinition) => {
    if (definition.parent) {
        return `${definition.group}/${definition.parent}/${definition.title}`
    }
    return GUIDE_SUBPAGES[definition.title] ? `${definition.group}/${definition.title}/${OVERVIEW}` : `${definition.group}/${definition.title}`
}

const getStoryName = (definition: IGuideDefinition) => !definition.parent && GUIDE_SUBPAGES[definition.title] ? OVERVIEW : definition.title

const getRank = (guide: IGuide) => {
    const top = guide.parent ?? guide.title
    return [GUIDE_GROUPS.indexOf(guide.group), GUIDE_ORDER[guide.group].indexOf(top), guide.parent ? 1 + (GUIDE_SUBPAGES[top] ?? []).indexOf(guide.title) : 0]
}

const compareRanks = (a: number[], b: number[]) => a.map((value, index) => value - b[index]).find(difference => difference !== 0) ?? 0

/** Every guide, in sidebar order: each parent before its subpages. */
export const GUIDES: IGuide[] = Object.entries(DEFINITIONS)
    .map(([path, definition]) => {
        const folder = path.slice(2, -'/guide.ts'.length)
        const storyPath = getPath(definition)
        return {
            ...definition,
            folder,
            path: storyPath,
            id: toStoryId(storyPath, getStoryName(definition)),
            sections: definition.sections.map(section => ({ ...section, files: loadExample(folder, section.example) })),
        }
    })
    .sort((a, b) => compareRanks(getRank(a), getRank(b)))

/** The subpages of a guide, in their order. */
export const getSubpages = (guide: IGuide): IGuide[] => GUIDES.filter(candidate => candidate.group === guide.group && candidate.parent === guide.title)

/** The guide a subpage belongs to. */
export const getParent = (guide: IGuide): IGuide | undefined => GUIDES.find(candidate => candidate.group === guide.group && !candidate.parent && candidate.title === guide.parent)

/** The guide in a folder under `src/guides`, such as `controls/grid`. */
export const getGuide = (folder: string): IGuide => {
    const guide = GUIDES.find(candidate => candidate.folder === folder)
    if (!guide) {
        throw new Error(`There is no guide in src/guides/${folder}.`)
    }
    return guide
}
