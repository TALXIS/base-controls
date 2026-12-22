import type { IGridExampleFile } from '../../grid/GridLivePreview'
import type { IAiKnowledgeTopic } from '../../ai/aiPrompt'
import crm from './crm.tsx?raw'
import plan from './plan.tsx?raw'
import repairs from './repairs.tsx?raw'

/** An app a chat wrote from one request in the playground, as it was pasted. */
export interface IChatApp {
    key: string
    title: string
    request: string
    files: IGridExampleFile[]
    /** What to ask for next. */
    suggestions: string[]
    knowledge?: IAiKnowledgeTopic[]
}

const toFiles = (code: string): IGridExampleFile[] => [{ name: 'GridExample.tsx', code }]

export const CHAT_APPS: IChatApp[] = [
    {
        key: 'repairs',
        title: 'Repair shop',
        request: 'Build a repair shop for bikes: what is wrong, a price, a due date, and the late ones in red',
        files: toFiles(repairs),
        suggestions: ['Add a view with only the late repairs', 'Group the repairs by status', 'Lock a repair once it is done'],
    },
    {
        key: 'crm',
        title: 'CRM',
        request: 'Turn this into a CRM: companies with an industry, a revenue column with a total and a status in colour',
        files: toFiles(crm),
        suggestions: ['Show the companies as pins on a map beside the list', 'Add views for customers and for leads', 'Translate the whole app into Czech'],
    },
    {
        key: 'plan',
        title: 'Project plan',
        request: 'Build a project plan with a task tree and a Gantt chart',
        files: toFiles(plan),
        suggestions: ['Mark the release day on the chart', 'Colour the bars by the person who does the task', 'Lock finished tasks'],
        knowledge: ['task-grid', 'gantt', 'task-stores'],
    },
]
