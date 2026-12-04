import type { IGridExampleFile } from '../grid/GridLivePreview'
import type { IGridDocsDataset } from '../grid/data'
import type { IAiKnowledgeTopic } from '../ai/aiPrompt'
import type { IGridExampleRunnerProps } from '../grid/GridExampleRunner'
import type { IExampleDemo } from '../grid/demo'

/** What a demo adds around its preview, such as a panel of switches its code reads. */
export type IDemoRunnerExtras = Pick<IGridExampleRunnerProps, 'previewProps' | 'renderAbovePreview'>

/** One demo app of the gallery. */
export interface IDemo {
    /** The story id, from the story's title. */
    id: string
    /** The sidebar group the demo sits in. */
    group?: 'Example apps'
    title: string
    /** One sentence of at most about 90 characters: what the reader can build. */
    pitch: string
    /** At most six words, for the gallery card. */
    tagline: string
    /** A Fluent v8 icon name for the gallery card. */
    iconName: string
    /** What the demo shows, as short tags. */
    features: string[]
    /** Things to click in the preview, each under about 90 characters. */
    tryIt: string[]
    /** The library parts the demo is built from. */
    builtWith: string[]
    files: IGridExampleFile[]
    /** Requests the AI assistant offers. */
    suggestions: string[]
    /** The reference files the assistant reads; all of them when omitted. */
    knowledge?: IAiKnowledgeTopic[]
    /** The docs dataset handed to the code as `provider`, for demos that use it. */
    dataset?: IGridDocsDataset
    /** Highlights at once, and the tour Play demo runs. */
    demo?: IExampleDemo
    /** The props `GridExample` is rendered with in the project under Your app. */
    appProps?: object
    /** Called by the page as a React hook. */
    useRunnerExtras?: () => IDemoRunnerExtras
}

/** The story id of a title, as Storybook derives it. */
export const toStoryId = (title: string, storyName: string) => {
    const slug = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
    return `${title.split('/').map(slug).join('-')}--${slug(storyName)}`
}

/** A link to a story that opens in the Storybook window around the canvas. */
export const storyHref = (storyId: string) => {
    try {
        return `${window.parent.location.pathname}?path=/story/${storyId}`
    } catch {
        return `?path=/story/${storyId}`
    }
}
