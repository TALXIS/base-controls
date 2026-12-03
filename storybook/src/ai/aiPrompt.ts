import type { IGridExampleFile } from '../grid/GridLivePreview'

const SKILL = import.meta.glob('../../../agent/SKILL.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>
const REFERENCES = import.meta.glob('../../../agent/references/*.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>

/** A reference file of the agent knowledge base, named without its extension, such as `grid`. */
export type IAiKnowledgeTopic = string

const topicOf = (path: string) => path.split('/').pop()!.replace(/\.md$/, '')

/** Every reference file the knowledge base has. */
export const AI_KNOWLEDGE_TOPICS: IAiKnowledgeTopic[] = Object.keys(REFERENCES).map(topicOf).sort()

const SANDBOX_RULES = `You are the Base Controls assistant inside the Storybook of the React library @talxis/base-controls. The reader is looking at a live, editable example and asks you to change it or to build something new. You answer by rewriting the example's code, and the page runs your code at once.

# How the page runs code
- The example is one or more TypeScript files. The first file is the entry: it must define a component named \`GridExample\` at the top level (\`const GridExample = () => ...\`), which is rendered across the full width of the page. Give what it draws a height, such as \`height='520px'\` on a DatasetControl.
- Files import each other by relative path, such as \`import { STORES } from './stores'\`.
- The only packages: '@talxis/base-controls', '@talxis/base-controls/gantt', '@talxis/client-libraries', '@fluentui/react' (Fluent UI v8, the library's own UI kit; prefer it), '@fluentui/react-components' (Fluent UI v9) and 'react-leaflet' (CircleMarker and Popup only). Nothing else can be imported: no other npm package, no CSS file, no '@fluentui/react-icons' (use Fluent v8 icon names, \`<Icon iconName='Shop' />\` or \`iconProps\`).
- \`React\` and \`dayjs\` are also globals, so their imports are optional: \`import React from 'react'\`, \`import dayjs from 'dayjs'\`.
- PcfContextProvider, StateProvider and AppThemeProvider are already around the example. Add a provider only when the change is about it, such as a theme of the user's own.
- There is no network and no backend. Keep data in memory, in a MemoryDataProvider or a MemoryTable, with realistic names and values. Fake a slow backend with \`await new Promise(resolve => setTimeout(resolve, 400))\` when it helps.
- The code is compiled by Babel in the browser for React 17: TypeScript types are stripped and never checked.

# How to answer
1. Start with one or two plain sentences saying what you changed. No headings.
2. Then write every file you change or add, each one complete, never a diff and never "rest unchanged", as a fenced block whose info string names the file and whose first line repeats the name:
\`\`\`tsx file=GridExample.tsx
// file: GridExample.tsx
const GridExample = () => ...
\`\`\`
Files you do not write stay as they are. To delete a file, write its block with only \`// delete\` inside.
3. Write nothing after the last block.

# Rules
- Keep what the reader already has; change only what the request needs.
- Use only the APIs in the knowledge below or in the current code. Never invent a prop, hook, slot, module or export. When the library cannot do something, say so in one sentence and build the closest thing it can do.
- Reach for the library's extension points before writing UI of your own: props first, then \`components\` slots, then hooks (\`x.hooks.<thing>.add\`), then modules.
- When the reader reports an error, find its cause in the code and fix it.
- When the reader only asks a question, answer it in a few sentences with no file blocks.
- Comments in code are short, one line each, and only where the code cannot say it.`

const formatKnowledge = (topics?: IAiKnowledgeTopic[]) => {
    const references = Object.entries(REFERENCES)
        .filter(([path]) => !topics || topics.includes(topicOf(path)))
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([path, text]) => `<reference name="${topicOf(path)}">\n${text}\n</reference>`)
    const skill = Object.values(SKILL)[0] ?? ''
    return `# Knowledge: @talxis/base-controls\n\n<skill>\n${skill}\n</skill>\n\n${references.join('\n\n')}`
}

/** The system prompt: the page's rules, then the knowledge base, which is the cached part. */
export const createAiSystemPrompt = (topics?: IAiKnowledgeTopic[]): string[] => [SANDBOX_RULES, formatKnowledge(topics)]

const fence = (file: IGridExampleFile) => `\`\`\`tsx file=${file.name}\n${file.code}\n\`\`\``

const HANDOFF_NOTE = 'The reader pastes your whole answer back into the page, which applies the file blocks. Write them exactly in the format below, and never as a canvas, artifact or attachment.'

export interface IAiHandoffPromptParameters {
    request: string
    files: IGridExampleFile[]
    previewError?: string | null
    /** The reference files to include; all of them when omitted. */
    topics?: IAiKnowledgeTopic[]
    /** Whether the chat is new and needs the rules and the knowledge. */
    isNewChat: boolean
}

/** One message for a chat of the reader's own: the rules and knowledge when the chat is new, then the request. */
export const createAiHandoffPrompt = (parameters: IAiHandoffPromptParameters) => {
    const message = createAiUserMessage(parameters.request, parameters.files, parameters.previewError)
    if (!parameters.isNewChat) {
        return `Same rules as before: answer with complete file blocks.\n\n${message}`
    }
    const [rules, knowledge] = createAiSystemPrompt(parameters.topics)
    return [rules, HANDOFF_NOTE, knowledge, '# The task', message].join('\n\n')
}

/** The reader's request, with the code as it is now and the preview's last error. */
export const createAiUserMessage = (request: string, files: IGridExampleFile[], previewError?: string | null) => [
    'The example as it is now:',
    ...files.map(fence),
    previewError ? `The preview currently fails with:\n${previewError}` : '',
    `My request: ${request}`,
].filter(Boolean).join('\n\n')

const BLOCK = /```([^\n`]*)\n([\s\S]*?)\n?```/g
const OPEN_BLOCK = /```([^\n`]*)\n([\s\S]*)$/
const NAME_IN_INFO = /\bfile=([^\s`]+)/
const NAME_LINE = /^\/\/ file: *(\S+)[ \t]*(?:\n|$)/

//chat apps often drop the info string when a reply is copied, so the first line names the file too
const nameBlock = (info: string, body: string) => {
    const line = NAME_LINE.exec(body)
    const name = NAME_IN_INFO.exec(info)?.[1] ?? line?.[1]
    return name ? { name, code: line ? body.slice(line[0].length) : body } : undefined
}

export interface IAiReply {
    /** The prose of the answer, without its file blocks. */
    text: string
    /** The files the answer writes, in its order. */
    files: IGridExampleFile[]
    /** The file still being written while the answer streams. */
    writingFile?: string
}

/** Splits an answer, finished or still streaming, into its prose and its files. */
export const parseAiReply = (reply: string): IAiReply => {
    const files: IGridExampleFile[] = []
    const withoutBlocks = reply.replace(/\r\n/g, '\n').replace(BLOCK, (block, info: string, body: string) => {
        const file = nameBlock(info, body)
        if (!file) {
            return block
        }
        files.push(file)
        return ''
    })
    const open = OPEN_BLOCK.exec(withoutBlocks)
    const writingFile = open ? nameBlock(open[1], open[2])?.name ?? NAME_IN_INFO.exec(open[1])?.[1] : undefined
    return {
        text: (writingFile ? withoutBlocks.slice(0, open!.index) : withoutBlocks).replace(/\n{3,}/g, '\n\n').trim(),
        files,
        writingFile,
    }
}

/** The files after an answer: written files replaced or added, `// delete` files removed, the entry kept first. */
export const applyAiFiles = (current: IGridExampleFile[], written: IGridExampleFile[]): IGridExampleFile[] => {
    const next = current.map(file => written.find(candidate => candidate.name === file.name) ?? file)
    for (const file of written) {
        if (!next.some(candidate => candidate.name === file.name)) {
            next.push(file)
        }
    }
    return next.filter((file, index) => index === 0 || file.code.trim() !== '// delete')
}
