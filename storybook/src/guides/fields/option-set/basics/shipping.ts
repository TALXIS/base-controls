export const SHIPPING_METHODS = [
    { Value: 1, Label: 'Standard', Color: '' },
    { Value: 2, Label: 'Express', Color: '' },
    { Value: 3, Label: 'Next day', Color: '' },
    { Value: 4, Label: 'Pick up in store', Color: '' },
]

export const DELIVERY: Record<number, { arrives: string, price: number }> = {
    1: { arrives: 'In 3 to 5 days', price: 0 },
    2: { arrives: 'In 2 days', price: 9 },
    3: { arrives: 'Tomorrow', price: 19 },
    4: { arrives: 'Ready in 2 hours', price: 0 },
}
