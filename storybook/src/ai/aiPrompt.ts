import type { IGridExampleFile } from '../grid/GridLivePreview'

const START = import.meta.glob('../../../agent/references/talxis-frontend.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>
const REFERENCES = import.meta.glob(['../../../agent/references/talxis-frontend-*.md', '!**/talxis-frontend-upgrade-*.md'], { query: '?raw', import: 'default', eager: true }) as Record<string, string>

/** A reference file of the agent knowledge base, such as `grid` for `talxis-frontend-grid.md`. */
export type IAiKnowledgeTopic = string

const topicOf = (path: string) => path.split('/').pop()!.replace(/^talxis-frontend-|\.md$/g, '')

/** Every reference file the knowledge base has. */
export const AI_KNOWLEDGE_TOPICS: IAiKnowledgeTopic[] = Object.keys(REFERENCES).map(topicOf).sort()

const SANDBOX_RULES = `You are the @talxis/frontend assistant inside the Storybook of @talxis/frontend, the React UI library for Power Apps. The reader is looking at a live, editable example and asks you to change it or to build something new. You answer by rewriting the example's code, and the page runs your code at once.

# How the page runs code
- The example is one or more TypeScript files. The first file is the entry: it must define a component named \`GridExample\` at the top level (\`const GridExample = () => ...\`), which is rendered across the full width of the page. Give what it draws a height, such as \`height='520px'\` on a DatasetControl.
- Files import each other by relative path, such as \`import { STORES } from './stores'\`.
- The only packages: 'react', 'dayjs', '@talxis/frontend', '@talxis/frontend/data' (the data layer: providers, IColumn, DataTypes), '@fluentui/react' (Fluent UI v8, the library's own UI kit; prefer it), '@fluentui/react-components' (Fluent UI v9) and 'react-leaflet' (CircleMarker, Circle, Polyline, Polygon, Rectangle, LayerGroup, Popup, Tooltip and useMap only). Nothing else can be imported: no other npm package, no CSS file (the page already loads leaflet.css), no '@fluentui/react-icons' (use Fluent v8 icon names, \`<Icon iconName='Shop' />\` or \`iconProps\`).
- Import everything you use, also \`React\` and \`dayjs\` (\`import dayjs from 'dayjs'\`), so the reader can copy the file into an app. \`declare module\` and an exported \`GridExample\` are fine.
- The page already wraps the example in \`App\`, which gives it the PCF context, state, theme and labels. A real app does the same once, around its root: \`ReactDOM.render(<App><MyPage /></App>, root)\`. Inside, add a single provider only when the change is about it, such as a theme for one area.
- There is no backend and no network for your code; only map tiles load. Keep data in memory, in a MemoryDataProvider or a MemoryTable, with realistic names and values. Fake a slow backend with \`await new Promise(resolve => setTimeout(resolve, 400))\` when it helps.
- The code is compiled by Babel in the browser for React 17, which strips the types. Write them so the file also passes a strict typecheck in the reader's app.

# How to answer
1. Start with one to three plain sentences saying what you changed, and that AG Grid needs its own licence when you added an Enterprise module. No headings.
2. Then write every file you change or add, each one complete, never a diff and never "rest unchanged", as a fenced block whose info string names the file and whose first line repeats the name:
\`\`\`tsx file=GridExample.tsx
// file: GridExample.tsx
const GridExample = () => ...
\`\`\`
Files you do not write stay as they are. Usually that means your answer is one block: the entry file.
3. Write nothing after the last block.

# Rules
- Keep what the reader already has; change only what the request needs. When the request is for another app, such as "turn this into" or "build", replace the example and its data.
- Give a column \`isPrimary\`, which draws it as a link, only when a click opens something.
- Put all your code in the entry file, \`GridExample.tsx\`. Never add a file and never move code into a new one: data, helpers and components of your own go in the entry file too. Change another existing file only when the request needs it.
- Use only the APIs in the knowledge below or in the current code. Never invent a prop, hook, slot, module or export. When the library cannot do something, say so in one sentence and build the closest thing it can do.
- Build with the library's controls wherever one fits: a \`Form\` to view or edit a record, a \`DatasetControl\` with a grid for any list, the ribbon for commands, the field controls for a single value. Plain Fluent UI is for layout around them.
- Show and read every amount, date, percentage and duration through the context's formatting (\`usePcfContext().formatting.formatCurrency\`, \`formatDateShort\`, \`parser\`) or \`record.getFormattedValue\`, never \`Intl\`, \`toLocaleString\`, \`toFixed\` or a hard-coded symbol.
- Reach for the library's extension points before writing UI of your own: props first, then \`components\` slots, then hooks (\`x.hooks.<thing>.add\`), then modules.
- For custom UI, start from what the control draws: render the slot's default part (\`DatasetControl.Ui.Pagination.Button\`, \`Ribbon.Ui.CommandBar.Commands\`), the grid's \`defaultRender\` or a field's \`onOverrideComponentProps\` with changed props, or wrap it. Replace a slot only when the piece must look like something else entirely.
- A piece the control has no slot for, such as a new grid cell, is built from the widget's parts (\`Grid.Cell.Root > Grid.Cell.Loading > Grid.Cell.Control\`), never from raw markup. A column's own cell drawn another way is \`Grid.Cell.Field\` around \`Grid.Cell.Renderer\` with its \`columnControl\` slot replaced, so editing, checks and commands stay the grid's.
- Reach a control drawn inside another through its own props: the grid of a DatasetControl through \`<Grid.ClientSide onSetup={...} />\`, not \`control.controls\`.
- When the reader reports an error, find its cause in the code and fix it.
- When the reader only asks a question, answer it in a few sentences with no file blocks.
- Comments in code are short, one line each, and only where the code cannot say it.`

const TEXTS: Record<IAiKnowledgeTopic, string> = Object.fromEntries(Object.entries(REFERENCES).map(([path, text]) => [topicOf(path), text]))

const TITLES: Record<IAiKnowledgeTopic, string> = {
    app: 'App setup and context',
    design: 'Page layout and design',
    data: 'Loading and saving data',
    records: 'Columns, records and formatting',
    'dataset-control': 'Dataset control',
    'grid-customize': 'Grid cells and rows',
    'task-grid': 'Task grid',
    formxml: 'Forms from FormXml',
    localization: 'Languages and labels',
    extending: 'Extending: slots, hooks, modules',
    'own-control': 'A control of your own',
    pcf: 'PCF controls',
    'pcf-dataset': 'PCF over a view',
    'packaged-pcf': 'Packaged PCF controls',
    'packaged-pcf-script': 'Packaged PCF scripts',
}

/** The name a reader sees for a reference file. */
export const getAiKnowledgeTitle = (topic: IAiKnowledgeTopic) => TITLES[topic] ?? topic.charAt(0).toUpperCase() + topic.slice(1).replace(/-/g, ' ')

/** The length in characters of a reference file. */
export const getAiKnowledgeSize = (topic: IAiKnowledgeTopic) => TEXTS[topic]?.length ?? 0

//what a request is about, by the words readers use for it
const TOPIC_WORDS: Record<IAiKnowledgeTopic, RegExp> = {
    'task-grid': /\b(tasks?|gantt|project|plan(ner|ning)?|timeline|subtasks?)\b/i,
    'task-stores': /\b(tasks?|gantt|project|plan(ner|ning)?|timeline|subtasks?)\b/i,
    gantt: /\b(gantt|timeline|project|schedule|milestones?|bars?)\b/i,
    map: /\b(maps?|pins?|routes?|places?|locations?|address(es)?)\b/i,
    checklist: /\b(check ?lists?|to-?dos?|tick(ed)? off)\b/i,
    form: /\b(forms?|panel|details?|wizard|tabs?|sections?)\b/i,
    fields: /\b(fields?|inputs?|picker|lookup)\b/i,
    ribbon: /\b(ribbon|commands?|buttons?|toolbar|menus?)\b/i,
    views: /\bviews?\b/i,
    localization: /\b(translat\w*|languages?|wording|labels?|czech|german|french|spanish)\b/i,
    theming: /\b(themes?|dark|brand\w*|palette)\b/i,
    'grid-customize': /\b(cells?|columns?|rows?|headers?|colou?r\w*|progress|total)\b/i,
    formxml: /\bform ?xml\b/i,
    'isolated-frame': /\b(iframes?|isolated?)\b/i,
    pcf: /\bpcf\b/i,
    'pcf-dataset': /\bpcf\b/i,
}

//after the page's and the request's topics, the references most requests lean on, as room allows
const TOPIC_PRIORITY: IAiKnowledgeTopic[] = [
    'extending', 'data', 'records', 'dataset-control', 'grid', 'design', 'grid-customize', 'form', 'fields', 'ribbon', 'views', 'app', 'own-control',
    'localization', 'theming', 'state', 'checklist', 'map',
]

//keeps a hand-off prompt small enough to paste into the common chat apps
const KNOWLEDGE_BUDGET = 200_000

/** The reference files whose subject a request names. */
export const getRequestedAiKnowledge = (request: string): IAiKnowledgeTopic[] => Object.keys(TOPIC_WORDS).filter(topic => TEXTS[topic] !== undefined && TOPIC_WORDS[topic].test(request))

/** The reference files a prompt carries unless the reader picks others: the page's, then what the request is about. */
export const getDefaultAiKnowledge = (topics: IAiKnowledgeTopic[] = [], request = ''): IAiKnowledgeTopic[] => {
    const own = topics.filter(topic => TEXTS[topic] !== undefined)
    let size = own.reduce((total, topic) => total + getAiKnowledgeSize(topic), 0)
    const included = [...own]
    for (const topic of [...getRequestedAiKnowledge(request), ...TOPIC_PRIORITY]) {
        if (!included.includes(topic) && size + getAiKnowledgeSize(topic) <= KNOWLEDGE_BUDGET) {
            included.push(topic)
            size += getAiKnowledgeSize(topic)
        }
    }
    return included
}

const formatReferences = (topics: IAiKnowledgeTopic[]) => topics.filter(topic => TEXTS[topic] !== undefined).map(topic => `<reference name="${topic}">\n${TEXTS[topic]}\n</reference>`).join('\n\n')

const formatKnowledge = (topics: IAiKnowledgeTopic[]) => {
    const included = topics.filter(topic => TEXTS[topic] !== undefined)
    const left = AI_KNOWLEDGE_TOPICS.filter(topic => !included.includes(topic))
    const start = Object.values(START)[0] ?? ''
    const note = left.length ? `\n\nThe references ${left.join(', ')} are left out for size. The start page's tables still say what the library has: never claim it lacks something because its reference is missing; use what is shown, and name the reference you would need.` : ''
    return `# Knowledge: @talxis/frontend\n\n<start>\n${start}\n</start>\n\n${formatReferences(included)}${note}`
}

const fence = (file: IGridExampleFile) => `\`\`\`tsx file=${file.name}\n${file.code}\n\`\`\``

const HANDOFF_NOTE = 'The reader pastes your whole answer back into the page, which applies the file blocks. Write them exactly in the format of "How to answer", and never as a canvas, artifact or attachment.'

export interface IAiHandoffPromptParameters {
    request: string
    files: IGridExampleFile[]
    previewError?: string | null
    /** The reference files the prompt carries, leaving out what the chat already has. */
    knowledge: IAiKnowledgeTopic[]
    /** Whether the chat is new and needs the rules and the knowledge. */
    isNewChat: boolean
}

/** One message for a chat of the reader's own: the rules and knowledge when the chat is new, then the request. */
export const createAiHandoffPrompt = (parameters: IAiHandoffPromptParameters) => {
    const message = createAiUserMessage(parameters.request, parameters.files, parameters.previewError)
    if (!parameters.isNewChat) {
        return ['Same rules as before: answer with complete file blocks.', formatReferences(parameters.knowledge), message].filter(Boolean).join('\n\n')
    }
    return [SANDBOX_RULES, HANDOFF_NOTE, formatKnowledge(parameters.knowledge), '# The task', message].join('\n\n')
}

const createAiUserMessage = (request: string, files: IGridExampleFile[], previewError?: string | null) => [
    'The example as it is now:',
    ...files.map(fence),
    previewError ? `The preview currently fails with:\n${previewError}` : '',
    `My request: ${request}`,
].filter(Boolean).join('\n\n')

const BLOCK = /```([^\n`]*)\n([\s\S]*?)\n?```/g
const OPEN_BLOCK = /```([^\n`]*)\n([\s\S]*)$/
const FILE_NAME = /([\w.-]+\.(?:tsx|ts|jsx|js|json))\b/
const NAME_LINE = /^\/\/ *(?:file: *)?([\w.-]+\.(?:tsx|ts|jsx|js|json))[ \t]*(?:\n|$)/
const HEADING_NAME = /^(?:file\s+)?([\w.-]+\.(?:tsx|ts|jsx|js|json))$/i
const CODE_START = /^(?:import |export |const |let |function |interface |type |enum |class |\/\/|\/\*|<)/

const headingName = (line: string) => HEADING_NAME.exec(line.replace(/[*#`_:>]/g, ' ').trim())?.[1]

const lastLineBefore = (text: string, offset: number) => text.slice(0, offset).trimEnd().split('\n').pop() ?? ''

//chat apps drop the info string on copy or name the file in a heading
const nameBlock = (info: string, body: string, lineBefore = '') => {
    const line = NAME_LINE.exec(body)
    const name = FILE_NAME.exec(info)?.[1] ?? line?.[1] ?? headingName(lineBefore)
    return name ? { name, code: line ? body.slice(line[0].length) : body } : undefined
}

export interface IAiReply {
    /** The prose of the answer, without its file blocks. */
    text: string
    /** The files the answer writes, in its order. */
    files: IGridExampleFile[]
    /** Code the answer holds without saying which file it is. */
    unnamed: string[]
}

/** Splits an answer into its prose and its files. */
export const parseAiReply = (reply: string): IAiReply => {
    const normalized = reply.replace(/\r\n/g, '\n')
    const trimmed = normalized.trim()
    if (!trimmed.includes('```') && CODE_START.test(trimmed)) {
        const file = nameBlock('', trimmed)
        return { text: '', files: file ? [file] : [], unnamed: file ? [] : [trimmed] }
    }
    const files: IGridExampleFile[] = []
    const unnamed: string[] = []
    const headings = new Set<string>()
    const withoutBlocks = normalized.replace(BLOCK, (block, info: string, body: string, offset: number) => {
        const lineBefore = lastLineBefore(normalized, offset)
        const file = nameBlock(info, body, lineBefore)
        if (!file) {
            unnamed.push(body)
            return block
        }
        if (headingName(lineBefore) === file.name) {
            headings.add(lineBefore)
        }
        files.push(file)
        return ''
    })
    const text = withoutBlocks.split('\n').filter(line => !headings.has(line.trimEnd())).join('\n')
    //a copied reply can lose its last closing fence
    const open = OPEN_BLOCK.exec(text)
    const lastFile = open ? nameBlock(open[1], open[2], lastLineBefore(text, open.index)) : undefined
    if (lastFile) {
        files.push(lastFile)
    }
    return {
        text: (lastFile ? text.slice(0, open!.index) : text).replace(/\n{3,}/g, '\n\n').trim(),
        files,
        unnamed,
    }
}

const EXPORTED = /export\s+(?:default\s+)?(?:const|let|function|class|interface|type|enum)\s+(\w+)/g

/** The file a piece of code without a name most likely is: one it redefines, or a new one named after its first export. */
export const guessFileName = (code: string, files: IGridExampleFile[]): string => {
    if (/\b(?:const|function)\s+GridExample\b/.test(code)) {
        return files[0].name
    }
    const exported = [...code.matchAll(EXPORTED)].map(match => match[1])
    const scored = files
        .map(file => ({ name: file.name, score: exported.filter(name => [...file.code.matchAll(EXPORTED)].some(match => match[1] === name)).length }))
        .sort((a, b) => b.score - a.score)
    if (scored[0]?.score > 0) {
        return scored[0].name
    }
    return exported[0] ? `${exported[0]}.${/<\w/.test(code) ? 'tsx' : 'ts'}` : files[0].name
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
