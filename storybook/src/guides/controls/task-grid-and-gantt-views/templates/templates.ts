import type { IMemoryTemplate } from '@talxis/base-controls'

export const TEMPLATES: IMemoryTemplate[] = [
    {
        id: 'usability',
        name: 'Run a usability test',
        data: { owner: 'Maya Cohen', done: 0 },
        children: [
            { data: { subject: 'Recruit five shoppers', owner: 'Maya Cohen', done: 0 } },
            { data: { subject: 'Run the sessions', owner: 'Arjun Rao', done: 0 } },
            { data: { subject: 'Write up what we learned', owner: 'Maya Cohen', done: 0 } },
        ],
    },
    {
        id: 'abtest',
        name: 'Run an A/B test',
        data: { owner: 'Arjun Rao', done: 0 },
        children: [
            { data: { subject: 'Pick the metric', owner: 'Maya Cohen', done: 0 } },
            { data: { subject: 'Build the variant', owner: 'Arjun Rao', done: 0 } },
            { data: { subject: 'Read the results', owner: 'Maya Cohen', done: 0 } },
        ],
    },
]
