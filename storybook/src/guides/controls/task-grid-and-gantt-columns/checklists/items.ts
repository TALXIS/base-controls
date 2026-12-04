import type { IMemoryTaskChecklistItem } from '@talxis/base-controls'

//each task's items, in their order
export const ITEMS: IMemoryTaskChecklistItem[] = [
    { id: 'g1', taskId: 'goals', name: 'Talk to the sales team', isCompleted: true },
    { id: 'g2', taskId: 'goals', name: 'Write down three goals', isCompleted: true },
    { id: 's1', taskId: 'sitemap', name: 'List the pages we keep', isCompleted: true },
    { id: 's2', taskId: 'sitemap', name: 'Group them into sections', isCompleted: false },
    { id: 's3', taskId: 'sitemap', name: 'Agree it with marketing', isCompleted: false },
    { id: 'p1', taskId: 'pages', name: 'Set up the templates', isCompleted: false },
    { id: 'p2', taskId: 'pages', name: 'Build the home page', isCompleted: false },
    { id: 'l1', taskId: 'launch', name: 'Point the domain at the new site', isCompleted: false },
    { id: 'l2', taskId: 'launch', name: 'Test every form', isCompleted: false },
    { id: 'l3', taskId: 'launch', name: 'Tell our customers', isCompleted: false },
]
