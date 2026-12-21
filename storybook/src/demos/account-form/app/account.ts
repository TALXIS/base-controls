import { createMemoryRecord } from '@talxis/base-controls'
import { DataTypes } from '@talxis/base-controls/data'
import type { IRecord } from '@talxis/base-controls/data'

export const CREDIT_LIMIT_WITHOUT_APPROVAL = 50000

const INDUSTRIES = [
    { Value: 1, Label: 'Consulting', Color: '#0078d4' },
    { Value: 2, Label: 'Manufacturing', Color: '#8764b8' },
    { Value: 3, Label: 'Retail', Color: '#038387' },
    { Value: 4, Label: 'Logistics', Color: '#ca5010' },
]

const RELATIONSHIPS = [
    { Value: 1, Label: 'Customer', Color: '#107c10' },
    { Value: 2, Label: 'Partner', Color: '#0078d4' },
    { Value: 3, Label: 'Prospect', Color: '#c19c00' },
]

const PAYMENT_TERMS = [
    { Value: 1, Label: 'Net 15', Color: '#107c10' },
    { Value: 2, Label: 'Net 30', Color: '#0078d4' },
    { Value: 3, Label: 'Net 60', Color: '#ca5010' },
]

const CONTACT_METHODS = [
    { Value: 1, Label: 'Any', Color: '#605e5c' },
    { Value: 2, Label: 'Email', Color: '#0078d4' },
    { Value: 3, Label: 'Phone', Color: '#038387' },
]

const YES_NO = [
    { Value: 0, Label: 'No', Color: '#605e5c' },
    { Value: 1, Label: 'Yes', Color: '#d13438' },
]

//stands in for your API
const save = async (record: IRecord) => {
    await new Promise(resolve => setTimeout(resolve, 800))
    const fields = record.getFields().filter(field => field.isDirty()).map(field => field.getColumn().name)
    if (Number(record.getValue('creditlimit')) > CREDIT_LIMIT_WITHOUT_APPROVAL) {
        return { recordId: record.getRecordId(), success: false, fields, errors: [{ fieldName: 'creditlimit', message: 'Over 50,000 needs approval from finance.' }] }
    }
    return { recordId: record.getRecordId(), success: true, fields }
}

//one account held in memory
export const account = createMemoryRecord({
    columns: [
        //RequiredLevel 2 makes the column required wherever it is edited
        { name: 'name', displayName: 'Account name', dataType: DataTypes.SingleLineText, metadata: { RequiredLevel: 2 } },
        { name: 'accountnumber', displayName: 'Account no.', dataType: DataTypes.SingleLineText },
        { name: 'telephone1', displayName: 'Phone', dataType: DataTypes.SingleLinePhone },
        { name: 'emailaddress1', displayName: 'Email', dataType: DataTypes.SingleLineEmail },
        { name: 'websiteurl', displayName: 'Website', dataType: DataTypes.SingleLineUrl },
        { name: 'address1_line1', displayName: 'Street', dataType: DataTypes.SingleLineText },
        { name: 'address1_city', displayName: 'City', dataType: DataTypes.SingleLineText },
        { name: 'address1_postalcode', displayName: 'Postal code', dataType: DataTypes.SingleLineText, metadata: { MaxLength: 10 } },
        { name: 'address1_country', displayName: 'Country', dataType: DataTypes.SingleLineText },
        { name: 'industrycode', displayName: 'Industry', dataType: DataTypes.OptionSet, metadata: { OptionSet: INDUSTRIES } },
        { name: 'relationship', displayName: 'Relationship', dataType: DataTypes.OptionSet, metadata: { OptionSet: RELATIONSHIPS } },
        { name: 'numberofemployees', displayName: 'Employees', dataType: DataTypes.WholeNone, metadata: { MinValue: 0 } },
        { name: 'revenue', displayName: 'Annual revenue', dataType: DataTypes.Currency },
        { name: 'customersince', displayName: 'Customer since', dataType: DataTypes.DateAndTimeDateOnly },
        { name: 'creditlimit', displayName: 'Credit limit', dataType: DataTypes.Currency, metadata: { MinValue: 0 } },
        { name: 'paymentterms', displayName: 'Payment terms', dataType: DataTypes.OptionSet, metadata: { OptionSet: PAYMENT_TERMS } },
        { name: 'preferredcontactmethod', displayName: 'Contact by', dataType: DataTypes.OptionSet, metadata: { OptionSet: CONTACT_METHODS } },
        { name: 'donotbulkemail', displayName: 'No marketing email', dataType: DataTypes.TwoOptions, metadata: { OptionSet: YES_NO } },
        { name: 'description', displayName: 'Description', dataType: DataTypes.Multiple },
    ],
    data: {
        accountid: '3f2b8c1e-5d4a-4e7b-9c61-2a8f0d7e4b15',
        name: 'Contoso Ltd.',
        accountnumber: 'ACC-01042',
        telephone1: '+420 222 512 300',
        emailaddress1: 'office@contoso.example',
        websiteurl: 'https://contoso.example',
        address1_line1: 'Na Příkopě 15',
        address1_city: 'Prague',
        address1_postalcode: '110 00',
        address1_country: 'Czechia',
        industrycode: 2,
        relationship: 1,
        numberofemployees: 240,
        revenue: 12400000,
        customersince: '2019-04-01',
        creditlimit: 40000,
        paymentterms: 2,
        preferredcontactmethod: 2,
        donotbulkemail: false,
        description: 'Makes office furniture and sells it through regional dealers in Central Europe.',
    },
    metadata: { PrimaryIdAttribute: 'accountid', PrimaryNameAttribute: 'name' },
    save,
})
