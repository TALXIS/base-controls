import { createMemoryRecord } from '@talxis/frontend'
import { DataTypes, DateTimeBehavior } from '@talxis/frontend/data'

const INDUSTRIES = [
    { Value: 1, Label: 'Manufacturing', Color: '#8764b8' },
    { Value: 2, Label: 'Retail', Color: '#038387' },
    { Value: 3, Label: 'Consulting', Color: '#0078d4' },
]

const INTERESTS = [
    { Value: 1, Label: 'Desks', Color: '#0078d4' },
    { Value: 2, Label: 'Chairs', Color: '#8764b8' },
    { Value: 3, Label: 'Lighting', Color: '#c19c00' },
]

const YES_NO = [
    { Value: 0, Label: 'No', Color: '#605e5c' },
    { Value: 1, Label: 'Yes', Color: '#107c10' },
]

export const account = createMemoryRecord({
    //a column's type decides which input its field gets
    columns: [
        { name: 'name', displayName: 'Account name', dataType: DataTypes.SingleLineText },
        { name: 'industrycode', displayName: 'Industry', dataType: DataTypes.OptionSet, metadata: { OptionSet: INDUSTRIES } },
        { name: 'telephone1', displayName: 'Phone', dataType: DataTypes.SingleLinePhone },
        { name: 'interests', displayName: 'Buys', dataType: DataTypes.MultiSelectOptionSet, metadata: { OptionSet: INTERESTS } },
        { name: 'websiteurl', displayName: 'Website', dataType: DataTypes.SingleLineUrl },
        { name: 'creditlimit', displayName: 'Credit limit', dataType: DataTypes.Currency },
        { name: 'customersince', displayName: 'Customer since', dataType: DataTypes.DateAndTimeDateOnly, metadata: { Behavior: DateTimeBehavior.DateOnly } },
        { name: 'iskey', displayName: 'Key customer', dataType: DataTypes.TwoOptions, metadata: { OptionSet: YES_NO } },
        { name: 'description', displayName: 'About', dataType: DataTypes.Multiple },
    ],
    data: {
        accountid: '3f2b8c1e-5d4a-4e7b-9c61-2a8f0d7e4b15',
        name: 'Contoso Ltd.',
        industrycode: 2,
        telephone1: '+420 222 555 030',
        interests: [1, 2],
        websiteurl: 'https://contoso.example',
        creditlimit: 40000,
        customersince: '2019-04-01',
        iskey: false,
        description: 'Sells office furniture through dealers in Central Europe.',
    },
    metadata: { PrimaryIdAttribute: 'accountid', PrimaryNameAttribute: 'name' },
})
