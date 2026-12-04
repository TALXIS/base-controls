export interface IAgendaItem {
    topic: string
    iconName: string
    minutes: number | null
}

export const AGENDA: IAgendaItem[] = [
    { topic: 'Welcome and coffee', iconName: 'CoffeeScript', minutes: 15 },
    { topic: 'Product demo', iconName: 'Presentation', minutes: 90 },
    { topic: 'Questions', iconName: 'Chat', minutes: 30 },
]
