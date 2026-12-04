import { DataTypes, IColumn, MemoryDataProvider } from '@talxis/client-libraries'

export const DEAL_COLUMNS: IColumn[] = [
    { name: 'name', displayName: 'Deal', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 210 },
    { name: 'owner', displayName: 'Account manager', dataType: DataTypes.SingleLineText, visualSizeFactor: 145 },
    { name: 'stage', displayName: 'Stage', dataType: DataTypes.OptionSet, visualSizeFactor: 110, metadata: { OptionSet: [
        { Value: 1, Label: 'Qualify', Color: '#605e5c' },
        { Value: 2, Label: 'Propose', Color: '#0078d4' },
        { Value: 3, Label: 'Negotiate', Color: '#c19c00' },
        { Value: 4, Label: 'Won', Color: '#107c10' },
        { Value: 5, Label: 'Lost', Color: '#a4262c' },
    ] } },
    { name: 'value', displayName: 'Value', dataType: DataTypes.Currency, visualSizeFactor: 115 },
    { name: 'probability', displayName: 'Probability (%)', dataType: DataTypes.WholeNone, visualSizeFactor: 125 },
    { name: 'closedate', displayName: 'Close date', dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 110 },
    { name: 'recurring', displayName: 'Recurring', dataType: DataTypes.TwoOptions, visualSizeFactor: 95, isHidden: true, metadata: { OptionSet: [
        { Value: 0, Label: 'No', Color: '#8a8886' },
        { Value: 1, Label: 'Yes', Color: '#107c10' },
    ] } },
    { name: 'contact', displayName: 'Contact', dataType: DataTypes.SingleLineEmail, visualSizeFactor: 185, isHidden: true },
    { name: 'nextstep', displayName: 'Next step', dataType: DataTypes.Multiple, visualSizeFactor: 300 },
]

export const DEALS = [
    { dealid: 'd1', name: 'Contoso: CRM rollout', owner: 'Anna Novak', stage: 3, value: 48000, probability: 70, closedate: '2026-12-18', recurring: true, contact: 'buyer@contoso.example', nextstep: 'Send the revised quote with the training days split out. Their buyer wants it before the board meets on the 15th, and legal still has to read the data processing terms.' },
    { dealid: 'd2', name: 'Fabrikam: Support renewal', owner: 'Ben Carter', stage: 2, value: 12500, probability: 45, closedate: '2027-01-15', recurring: true, contact: 'it@fabrikam.example', nextstep: 'Renewal call booked.' },
    { dealid: 'd3', name: 'Northwind: Data migration', owner: 'Chloé Martin', stage: 1, value: 31000, probability: 20, closedate: '2027-02-27', recurring: false, contact: 'ops@northwind.example', nextstep: 'Scope the migration: two databases, about 40 GB. Ask whether the archive from 2019 has to move as well, or can stay read-only on the old server.' },
    { dealid: 'd4', name: 'Litware: Licence upgrade', owner: 'David Kim', stage: 4, value: 22000, probability: 100, closedate: '2026-11-20', recurring: true, contact: 'finance@litware.example', nextstep: 'Signed. Hand over to onboarding.' },
    { dealid: 'd5', name: 'Tailspin Toys: Onboarding', owner: 'Anna Novak', stage: 2, value: 9500, probability: 45, closedate: '2027-01-08', recurring: false, contact: 'hr@tailspin.example', nextstep: 'Waiting for HR to confirm the number of new starters in January.' },
    { dealid: 'd6', name: 'Woodgrove: Analytics pilot', owner: 'Ben Carter', stage: 5, value: 56000, probability: 0, closedate: '2026-11-04', recurring: false, contact: 'cio@woodgrove.example', nextstep: 'Lost on price to a local partner. Ask again in Q3, when their contract is up for review.' },
    { dealid: 'd7', name: 'Proseware: CRM rollout', owner: 'Chloé Martin', stage: 3, value: 41000, probability: 70, closedate: '2026-12-30', recurring: true, contact: 'sales@proseware.example', nextstep: 'Demo went well. The sales director asked for references from two customers in retail, and for a plan that phases the rollout by region.' },
    { dealid: 'd8', name: 'Alpine Ski House: Renewal', owner: 'David Kim', stage: 1, value: 7000, probability: 20, closedate: '2027-03-12', recurring: true, contact: 'office@alpineski.example', nextstep: 'Check the ski season dates before proposing a start.' },
    { dealid: 'd9', name: 'Wide World: Staff training', owner: 'Anna Novak', stage: 4, value: 15500, probability: 100, closedate: '2026-11-28', recurring: false, contact: 'learning@wideworld.example', nextstep: 'Invoice sent.' },
    { dealid: 'd10', name: 'Adventure Works: Migration', owner: 'Ben Carter', stage: 2, value: 27500, probability: 45, closedate: '2027-02-05', recurring: false, contact: 'it@adventure-works.example', nextstep: 'Technical call on Tuesday with their IT lead.' },
    { dealid: 'd11', name: 'Contoso: Analytics add-on', owner: 'Chloé Martin', stage: 1, value: 18000, probability: 20, closedate: null, recurring: true, contact: 'buyer@contoso.example', nextstep: null },
    { dealid: 'd12', name: 'Fabrikam: Licence upgrade', owner: 'David Kim', stage: 3, value: 34500, probability: 70, closedate: '2027-01-22', recurring: true, contact: 'it@fabrikam.example', nextstep: 'Price agreed. Waiting for the purchase order, which their finance team says takes about two weeks after the quarter closes.' },
]

export const createDealsProvider = () => new MemoryDataProvider({
    dataSource: DEALS,
    metadata: { PrimaryIdAttribute: 'dealid', PrimaryNameAttribute: 'name', LogicalName: 'deal' },
    columns: DEAL_COLUMNS,
})
