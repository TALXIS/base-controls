import dayjs from 'dayjs'
import { DataTypes, DateTimeBehavior, IColumn } from '@talxis/frontend/data'
import { getClassIdForColumn } from '../constants'

const METADATA = { IsValidForUpdate: true }

const INDUSTRIES = [
    { Value: 1, Label: 'Restaurants', Color: '#ca5010' },
    { Value: 2, Label: 'Hotels', Color: '#8764b8' },
    { Value: 3, Label: 'Offices', Color: '#0078d4' },
]

const YES_NO = [
    { Value: 0, Label: 'No', Color: '#605e5c' },
    { Value: 1, Label: 'Yes', Color: '#107c10' },
]

export const ACCOUNT_METADATA = { PrimaryIdAttribute: 'accountid', PrimaryNameAttribute: 'name' }

export const ACCOUNT_COLUMNS: IColumn[] = [
    { name: 'name', displayName: 'Account name', dataType: DataTypes.SingleLineText, metadata: { ...METADATA, RequiredLevel: 2 } },
    { name: 'telephone1', displayName: 'Phone', dataType: DataTypes.SingleLinePhone, metadata: METADATA },
    { name: 'websiteurl', displayName: 'Website', dataType: DataTypes.SingleLineUrl, metadata: METADATA },
    { name: 'industrycode', displayName: 'Industry', dataType: DataTypes.OptionSet, metadata: { ...METADATA, OptionSet: INDUSTRIES } },
    { name: 'description', displayName: 'About', dataType: DataTypes.Multiple, metadata: METADATA },
    { name: 'creditlimit', displayName: 'Credit limit', dataType: DataTypes.Currency, metadata: METADATA },
    { name: 'iskey', displayName: 'Key customer', dataType: DataTypes.TwoOptions, metadata: { ...METADATA, OptionSet: YES_NO } },
    { name: 'street', displayName: 'Street', dataType: DataTypes.SingleLineText, metadata: METADATA },
    { name: 'city', displayName: 'City', dataType: DataTypes.SingleLineText, metadata: METADATA },
    { name: 'nextdelivery', displayName: 'Next delivery', dataType: DataTypes.DateAndTimeDateOnly, metadata: { ...METADATA, Behavior: DateTimeBehavior.DateOnly } },
    { name: 'customersince', displayName: 'Customer since', dataType: DataTypes.DateAndTimeDateOnly, metadata: { ...METADATA, Behavior: DateTimeBehavior.DateOnly } },
    { name: 'employees', displayName: 'Employees', dataType: DataTypes.WholeNone, metadata: METADATA },
] as IColumn[]

export const ACCOUNT_DATA: Record<string, unknown> = {
    accountid: '7a5d1f3c-2b8e-4c60-9d47-e0f6a1b2c384',
    name: 'Fourth Coffee',
    telephone1: '+44 20 7946 0155',
    websiteurl: 'https://fourthcoffee.example',
    industrycode: 1,
    description: 'Roasts its own coffee and runs nine cafés.',
    creditlimit: 40000,
    iskey: true,
    street: '18 Market Street',
    city: 'Leeds',
    nextdelivery: dayjs().add(4, 'day').format('YYYY-MM-DD'),
    customersince: '2019-04-01',
    employees: 64,
}

let lastId = 0
const id = () => `{10000000-0000-0000-0000-${String(++lastId).padStart(12, '0')}}`

const labels = (english: string, german: string) =>
    `<labels><label description="${english}" languagecode="1033" /><label description="${german}" languagecode="1031" /></labels>`

const cell = (name: string, german: string, attributes = '') => {
    const column = ACCOUNT_COLUMNS.find(candidate => candidate.name === name)
    return `<cell id="${id()}" showlabel="true" locklevel="0" ${attributes}>
        ${labels(column!.displayName!, german)}
        <control id="${name}" classid="${getClassIdForColumn(column)}" datafieldname="${name}" disabled="false" />
    </cell>`
}

const section = (name: string, text: string, cells: { columns: string, labelPosition: string, rows: string[] }) =>
    `<section name="${name}" id="${id()}" showlabel="true" showbar="false" locklevel="0" IsUserDefined="1" layout="varwidth" columns="${cells.columns}" labelwidth="115" celllabelalignment="Left" celllabelposition="${cells.labelPosition}">
        ${text}
        <rows>${cells.rows.map(row => `<row>${row}</row>`).join('')}</rows>
    </section>`

const tab = (name: string, text: string, isExpanded: boolean, columns: { width: number, section: string }[]) =>
    `<tab name="${name}" id="${id()}" verticallayout="true" IsUserDefined="1" locklevel="0" expanded="${isExpanded}" showlabel="true">
        ${text}
        <columns>${columns.map(column => `<column width="${column.width}%"><sections>${column.section}</sections></column>`).join('')}</columns>
    </tab>`

export const ACCOUNT_FORM_XML = `<form shownavigationbar="false" showImage="false"><tabs>${[
    tab('overview', labels('Overview', 'Übersicht'), true, [
        {
            width: 65, section: section('company', labels('Company', 'Firma'), {
                columns: '11', labelPosition: 'Left', rows: [
                    cell('name', 'Firmenname') + cell('telephone1', 'Telefon'),
                    cell('websiteurl', 'Webseite') + cell('industrycode', 'Branche'),
                    cell('description', 'Beschreibung', 'colspan="2" rowspan="2"'),
                    '',
                ],
            }),
        },
        {
            width: 35, section: section('credit', labels('Credit', 'Kredit'), {
                columns: '1', labelPosition: 'Top', rows: [
                    cell('creditlimit', 'Kreditlimit'),
                    cell('iskey', 'Schlüsselkunde'),
                ],
            }),
        },
    ]),
    tab('delivery', labels('Delivery', 'Lieferung'), false, [
        {
            width: 100, section: section('address', labels('Where and when', 'Wohin und wann'), {
                columns: '11', labelPosition: 'Left', rows: [
                    cell('street', 'Straße') + cell('city', 'Ort'),
                    cell('nextdelivery', 'Nächste Lieferung'),
                ],
            }),
        },
    ]),
].join('')}</tabs></form>`
