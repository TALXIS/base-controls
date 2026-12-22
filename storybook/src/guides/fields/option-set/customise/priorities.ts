export const PRIORITIES = [
    { Value: 1, Label: 'Low', Color: '' },
    { Value: 2, Label: 'Normal', Color: '' },
    { Value: 3, Label: 'High', Color: '' },
    { Value: 4, Label: 'Urgent', Color: '' },
]

export const PRIORITY_DETAILS: Record<string, { iconName: string, color: 'bodyText' | 'errorText', answerWithin: string }> = {
    1: { iconName: 'SortDown', color: 'bodyText', answerWithin: '3 days' },
    2: { iconName: 'CircleRing', color: 'bodyText', answerWithin: '1 day' },
    3: { iconName: 'SortUp', color: 'errorText', answerWithin: '4 hours' },
    4: { iconName: 'Warning', color: 'errorText', answerWithin: '30 minutes' },
}
