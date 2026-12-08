import { createMemoryRecord } from '@talxis/base-controls'
import { DataTypes } from '@talxis/base-controls/data'

export const company = createMemoryRecord({
    columns: [
        { name: 'companynumber', displayName: 'Company number', dataType: DataTypes.SingleLineText },
        { name: 'name', displayName: 'Company name', dataType: DataTypes.SingleLineText },
        { name: 'street', displayName: 'Street', dataType: DataTypes.SingleLineText },
        { name: 'city', displayName: 'City', dataType: DataTypes.SingleLineText },
        { name: 'employees', displayName: 'Employees', dataType: DataTypes.WholeNone },
    ],
    data: {
        accountid: '6e0d9a3b-27c4-4f1e-9b58-1a4c7e2d8f60',
        companynumber: null,
        name: null,
        street: null,
        city: null,
        employees: null,
    },
    metadata: { PrimaryIdAttribute: 'accountid', PrimaryNameAttribute: 'name' },
})

//stands in for a public company register
export const REGISTER = [
    { companynumber: '04512873', name: 'Northwind Traders Ltd', street: '12 Wharf Road', city: 'London', employees: 240 },
    { companynumber: '09877321', name: 'Fourth Coffee Ltd', street: '3 Deansgate', city: 'Manchester', employees: 58 },
    { companynumber: '11230456', name: 'Tailspin Toys plc', street: '88 Queen Street', city: 'Glasgow', employees: 1120 },
]
