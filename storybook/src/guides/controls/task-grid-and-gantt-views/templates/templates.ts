import type { IMemoryTemplate } from '@talxis/frontend'

export const TEMPLATES: IMemoryTemplate[] = [
    {
        id: 'usability',
        name: 'Usability test',
        data: { owner: 'Maya Cohen', done: 0 },
        children: [
            { data: { subject: 'Find testers', owner: 'Maya Cohen', done: 0 } },
            { data: { subject: 'Run sessions', owner: 'Arjun Rao', done: 0 } },
            { data: { subject: 'Write it up', owner: 'Maya Cohen', done: 0 } },
        ],
    },
    {
        id: 'abtest',
        name: 'A/B test',
        data: { owner: 'Arjun Rao', done: 0 },
        children: [
            { data: { subject: 'Pick the metric', owner: 'Maya Cohen', done: 0 } },
            { data: { subject: 'Build the variant', owner: 'Arjun Rao', done: 0 } },
            { data: { subject: 'Read the results', owner: 'Maya Cohen', done: 0 } },
        ],
    },
]
