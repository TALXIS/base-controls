import type { IMemoryTemplate } from '@talxis/base-controls'

export const TEMPLATES: IMemoryTemplate[] = [
    {
        id: 'usability',
        name: 'Run a usability test',
        data: { owner: 'Priya Shah', done: 0 },
        children: [
            { data: { subject: 'Recruit five users', owner: 'Priya Shah', done: 0 } },
            { data: { subject: 'Run the sessions', owner: 'Priya Shah', done: 0 } },
            { data: { subject: 'Write up what we learned', owner: 'Eva Novak', done: 0 } },
        ],
    },
    {
        id: 'landing',
        name: 'Launch a landing page',
        data: { owner: 'Tom Hughes', done: 0 },
        children: [
            { data: { subject: 'Write the copy', owner: 'Eva Novak', done: 0 } },
            { data: { subject: 'Design the page', owner: 'Priya Shah', done: 0 } },
            { data: { subject: 'Build and publish it', owner: 'Tom Hughes', done: 0 } },
        ],
    },
]
