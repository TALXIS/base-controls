export interface IAgendaItem {
    id: string
    topic: string
    minutes: number | null
}

export const AGENDA: IAgendaItem[] = [
    { id: 'welcome', topic: 'Welcome and coffee', minutes: 15 },
    { id: 'demo', topic: 'Product demo', minutes: 90 },
    { id: 'questions', topic: 'Questions', minutes: 30 },
]
