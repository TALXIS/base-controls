import { createMemoryRecord } from '@talxis/base-controls'
import { DataTypes } from '@talxis/base-controls/data'

const INDUSTRIES = [
    { Value: 1, Label: 'Consulting', Color: '#0078d4' },
    { Value: 2, Label: 'Manufacturing', Color: '#8764b8' },
    { Value: 3, Label: 'Retail', Color: '#038387' },
]

export const account = createMemoryRecord({
    columns: [
        { name: 'name', displayName: 'Account name', dataType: DataTypes.SingleLineText },
        { name: 'telephone1', displayName: 'Phone', dataType: DataTypes.SingleLinePhone },
        { name: 'emailaddress1', displayName: 'Email', dataType: DataTypes.SingleLineEmail },
        { name: 'industrycode', displayName: 'Industry', dataType: DataTypes.OptionSet, metadata: { OptionSet: INDUSTRIES } },
        { name: 'numberofemployees', displayName: 'Employees', dataType: DataTypes.WholeNone },
        { name: 'revenue', displayName: 'Annual revenue', dataType: DataTypes.Currency },
        { name: 'address1_line1', displayName: 'Street', dataType: DataTypes.SingleLineText },
        { name: 'address1_city', displayName: 'City', dataType: DataTypes.SingleLineText },
        { name: 'address1_postalcode', displayName: 'Postal code', dataType: DataTypes.SingleLineText },
        { name: 'address1_country', displayName: 'Country', dataType: DataTypes.SingleLineText },
    ],
    data: {
        accountid: '8a41d2c7-1b0e-4f39-a6d5-7c2e9b3f1a08',
        name: 'Fabrikam Logistics',
        telephone1: '+49 30 901 820',
        emailaddress1: 'hello@fabrikam.example',
        industrycode: 2,
        numberofemployees: 85,
        revenue: 4200000,
        address1_line1: 'Friedrichstraße 68',
        address1_city: 'Berlin',
        address1_postalcode: '10117',
        address1_country: 'Germany',
    },
    metadata: { PrimaryIdAttribute: 'accountid', PrimaryNameAttribute: 'name' },
})
