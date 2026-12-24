import dayjs from 'dayjs'
import { DataTypes, DateTimeBehavior, IColumn, MemoryDataProvider } from '@talxis/frontend/data'

const daysAgo = (days: number) => dayjs().subtract(days, 'day').format('YYYY-MM-DD')

const REVIEW_COLUMNS: IColumn[] = [
    { name: 'product', displayName: 'Product', dataType: DataTypes.SingleLineText, visualSizeFactor: 140 },
    { name: 'rating', displayName: 'Rating', dataType: DataTypes.OptionSet, visualSizeFactor: 100, metadata: { OptionSet: [
        { Value: 1, Label: '★', Color: '#d13438' },
        { Value: 2, Label: '★★', Color: '#ca5010' },
        { Value: 3, Label: '★★★', Color: '#c19c00' },
        { Value: 4, Label: '★★★★', Color: '#498205' },
        { Value: 5, Label: '★★★★★', Color: '#107c10' },
    ] } },
    { name: 'comment', displayName: 'Review', dataType: DataTypes.Multiple, visualSizeFactor: 420 },
    { name: 'customer', displayName: 'Customer', dataType: DataTypes.SingleLineText, visualSizeFactor: 130 },
    { name: 'date', displayName: 'Posted', dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 110, metadata: { Behavior: DateTimeBehavior.DateOnly } },
]

const REVIEWS = [
    { reviewid: 'r1', customer: 'Marta Kowalska', product: 'Espresso machine', rating: 5, date: daysAgo(1), comment: 'Arrived two days early and was easy to set up. The milk frother is quiet, and the coffee tastes as good as in our local café. The descaling reminder is a nice touch. I would buy it again without a second thought.' },
    { reviewid: 'r2', customer: 'Tom Hughes', product: 'Burr grinder', rating: 3, date: daysAgo(3), comment: 'Grinds evenly, but it is loud. My flat is small, so I grind the beans the night before and keep them in a jar, which rather misses the point of a grinder.' },
    { reviewid: 'r3', customer: 'Lucie Dvořáková', product: 'Cold brew jar', rating: 4, date: daysAgo(4), comment: 'Makes a litre at a time and fits in the fridge door. The filter is fiddly to clean, so I soak it overnight in warm water with a spoon of baking soda.' },
    { reviewid: 'r4', customer: 'Jonas Becker', product: 'Espresso machine', rating: 1, date: daysAgo(6), comment: 'The steam wand stopped working after a week. Support answered quickly and sent a replacement, but I had to pack the old one myself and take it to the post office, and the courier missed the first pickup.' },
    { reviewid: 'r5', customer: 'Sofia Rossi', product: 'Travel mug', rating: 5, date: daysAgo(9), comment: 'Keeps coffee hot all morning and has never leaked in my bag. The lid comes apart for cleaning, and the handle folds flat, so it fits the holder in the car.' },
    { reviewid: 'r6', customer: 'Pierre Laurent', product: 'Burr grinder', rating: 4, date: daysAgo(11), comment: 'A clear step up from a blade grinder. Twelve settings are enough for both espresso and filter, and the hopper comes off without spilling beans over the counter.' },
]

export const createReviewsProvider = () => new MemoryDataProvider({
    dataSource: REVIEWS,
    metadata: { PrimaryIdAttribute: 'reviewid', PrimaryNameAttribute: 'product', LogicalName: 'review' },
    columns: REVIEW_COLUMNS,
})
