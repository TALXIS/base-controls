export interface IAgendaItem {
    topic: string
    minutes: number | null
}

export const AGENDA: IAgendaItem[] = [
    { topic: 'Welcome and coffee', minutes: 15 },
    { topic: 'Product demo', minutes: 90 },
    { topic: 'Questions', minutes: 30 },
]
