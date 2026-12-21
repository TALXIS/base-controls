export const PRIORITIES = [
    { Value: 1, Label: 'Low', Color: '' },
    { Value: 2, Label: 'Normal', Color: '' },
    { Value: 3, Label: 'High', Color: '' },
    { Value: 4, Label: 'Urgent', Color: '' },
]

export const PRIORITY_ICONS: Record<string, { iconName: string, color: string }> = {
    1: { iconName: 'SortDown', color: '#8a8886' },
    2: { iconName: 'CircleRing', color: '#0078d4' },
    3: { iconName: 'SortUp', color: '#ca5010' },
    4: { iconName: 'Warning', color: '#d13438' },
}
