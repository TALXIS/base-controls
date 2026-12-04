export const SHIPPING_METHODS = [
    { Value: 1, Label: 'Standard', Color: '' },
    { Value: 2, Label: 'Express', Color: '' },
    { Value: 3, Label: 'Next day', Color: '' },
    { Value: 4, Label: 'Pick up in store', Color: '' },
]

export const DELIVERY: Record<number, { arrives: string, price: string }> = {
    1: { arrives: 'Arrives in 3 to 5 days', price: 'Free' },
    2: { arrives: 'Arrives in 2 days', price: '$9.00' },
    3: { arrives: 'Arrives tomorrow', price: '$19.00' },
    4: { arrives: 'Ready in 2 hours', price: 'Free' },
}
