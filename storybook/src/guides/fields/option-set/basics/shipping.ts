export const SHIPPING_METHODS = [
    { Value: 1, Label: 'Standard', Color: '' },
    { Value: 2, Label: 'Express', Color: '' },
    { Value: 3, Label: 'Next day', Color: '' },
    { Value: 4, Label: 'Pick up in store', Color: '' },
]

export const DELIVERY: Record<number, string> = {
    1: 'In 3 to 5 days, free',
    2: 'In 2 days, $9.00',
    3: 'Tomorrow, $19.00',
    4: 'Ready in 2 hours, free',
}
