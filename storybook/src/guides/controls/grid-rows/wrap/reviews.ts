import { DataTypes, IColumn, MemoryDataProvider } from '@talxis/base-controls/data'

export const REVIEW_COLUMNS: IColumn[] = [
    { name: 'customer', displayName: 'Customer', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 150 },
    { name: 'product', displayName: 'Product', dataType: DataTypes.SingleLineText, visualSizeFactor: 160 },
    { name: 'rating', displayName: 'Rating', dataType: DataTypes.OptionSet, visualSizeFactor: 100, metadata: { OptionSet: [
        { Value: 1, Label: '★', Color: '#d13438' },
        { Value: 2, Label: '★★', Color: '#ca5010' },
        { Value: 3, Label: '★★★', Color: '#c19c00' },
        { Value: 4, Label: '★★★★', Color: '#498205' },
        { Value: 5, Label: '★★★★★', Color: '#107c10' },
    ] } },
    { name: 'comment', displayName: 'Review', dataType: DataTypes.Multiple, visualSizeFactor: 420 },
    { name: 'date', displayName: 'Posted', dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 110 },
]

export const REVIEWS = [
    { reviewid: 'r1', customer: 'Marta Kowalska', product: 'Espresso machine', rating: 5, date: '2026-11-30', comment: 'Arrived two days early and was easy to set up. The milk frother is quiet, and the coffee tastes as good as in our local café. The descaling reminder is a nice touch. I would buy it again without a second thought.' },
    { reviewid: 'r2', customer: 'Tom Hughes', product: 'Burr grinder', rating: 3, date: '2026-11-28', comment: 'Grinds evenly, but it is loud.' },
    { reviewid: 'r3', customer: 'Lucie Dvořáková', product: 'Cold brew jar', rating: 4, date: '2026-11-27', comment: 'Makes a litre at a time and fits in the fridge door. The filter is fiddly to clean, so I soak it overnight.' },
    { reviewid: 'r4', customer: 'Jonas Becker', product: 'Espresso machine', rating: 1, date: '2026-11-25', comment: 'The steam wand stopped working after a week. Support answered quickly and sent a replacement, but I had to pack the old one myself and take it to the post office, and the courier missed the first pickup.' },
    { reviewid: 'r5', customer: 'Sofia Rossi', product: 'Travel mug', rating: 5, date: '2026-11-22', comment: 'Keeps coffee hot all morning.' },
    { reviewid: 'r6', customer: 'Pierre Laurent', product: 'Burr grinder', rating: 4, date: '2026-11-20', comment: 'A clear step up from a blade grinder. Twelve settings is enough for espresso and filter.' },
]

export const createReviewsProvider = () => new MemoryDataProvider({
    dataSource: REVIEWS,
    metadata: { PrimaryIdAttribute: 'reviewid', PrimaryNameAttribute: 'customer', LogicalName: 'review' },
    columns: REVIEW_COLUMNS,
})
