import { DataTypes } from '@talxis/frontend/data'
import type { IColumn } from '@talxis/frontend/data'

const ELLIE = 1
const RAVI = 2
const FINN = 3

export const TECHNICIANS = [
    { Value: ELLIE, Label: 'Ellie Ward', Color: '#0078d4' },
    { Value: RAVI, Label: 'Ravi Patel', Color: '#107c10' },
    { Value: FINN, Label: 'Finn Cole', Color: '#8764b8' },
]

/** The pin of a visit without a technician. */
export const NOBODY_COLOUR = '#d13438'

export const METADATA = { PrimaryIdAttribute: 'visitid', PrimaryNameAttribute: 'customer', LogicalName: 'visit', QuickFindColumns: ['customer', 'job'] }

export const COLUMNS: IColumn[] = [
    { name: 'time', displayName: 'Time', dataType: DataTypes.SingleLineText, visualSizeFactor: 70 },
    { name: 'customer', displayName: 'Customer', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 180 },
    { name: 'technician', displayName: 'Technician', dataType: DataTypes.OptionSet, visualSizeFactor: 110, metadata: { OptionSet: TECHNICIANS } },
    //read by the pins and the cards
    { name: 'job', displayName: 'Job', dataType: DataTypes.SingleLineText, isHidden: true },
    { name: 'bring', displayName: 'Bring', dataType: DataTypes.SingleLineText, isHidden: true },
    { name: 'phone', displayName: 'Phone', dataType: DataTypes.SingleLinePhone, isHidden: true },
    { name: 'lat', displayName: 'Latitude', dataType: DataTypes.Decimal, isHidden: true },
    { name: 'lng', displayName: 'Longitude', dataType: DataTypes.Decimal, isHidden: true },
]

//a heating company's day in London
export const VISITS = [
    { visitid: 'v1', time: '08:00', customer: 'Chelsea Dental Care', job: 'Yearly boiler check', bring: 'Gas analyser', phone: '020 7946 0101', technician: ELLIE, lat: 51.4875, lng: -0.1687 },
    { visitid: 'v2', time: '08:00', customer: 'Kings Cross Books', job: 'Radiators stay cold', bring: 'Bleed key, valves', phone: '020 7946 0102', technician: RAVI, lat: 51.5309, lng: -0.1233 },
    { visitid: 'v3', time: '08:30', customer: 'Greenwich Kitchen', job: 'Yearly boiler check', bring: 'Gas analyser', phone: '020 7946 0103', technician: FINN, lat: 51.4826, lng: -0.0077 },
    { visitid: 'v4', time: '09:30', customer: 'Notting Hill Studio', job: 'Boiler loses pressure', bring: 'Expansion vessel', phone: '020 7946 0104', technician: ELLIE, lat: 51.5094, lng: -0.1967 },
    { visitid: 'v5', time: '10:00', customer: 'Camden Yoga', job: 'New thermostat', bring: 'Thermostat', phone: '020 7946 0105', technician: RAVI, lat: 51.539, lng: -0.1426 },
    { visitid: 'v6', time: '10:30', customer: 'Canary Offices', job: 'Pump makes a noise', bring: 'Circulation pump', phone: '020 7946 0106', technician: FINN, lat: 51.5054, lng: -0.0235 },
    { visitid: 'v7', time: '11:30', customer: 'Hackney Nursery', job: 'No hot water', bring: 'Heat exchanger', phone: '020 7946 0107', technician: null, lat: 51.545, lng: -0.0553 },
    { visitid: 'v8', time: '13:00', customer: 'Hammersmith Bakery', job: 'Leaking valve', bring: 'Valves', phone: '020 7946 0108', technician: ELLIE, lat: 51.4927, lng: -0.2248 },
    { visitid: 'v9', time: '13:00', customer: 'Islington Theatre', job: 'Yearly boiler check', bring: 'Gas analyser', phone: '020 7946 0109', technician: RAVI, lat: 51.5362, lng: -0.1033 },
    { visitid: 'v10', time: '13:30', customer: 'Stratford Gym', job: 'Showers run cold', bring: 'Mixer valve', phone: '020 7946 0110', technician: FINN, lat: 51.5416, lng: -0.0033 },
    { visitid: 'v11', time: '15:00', customer: 'Clapham Vets', job: 'Boiler does not start', bring: 'Ignition set', phone: '020 7946 0111', technician: null, lat: 51.4618, lng: -0.1384 },
    { visitid: 'v12', time: '15:30', customer: 'Shoreditch Design', job: 'New thermostat', bring: 'Thermostat', phone: '020 7946 0112', technician: FINN, lat: 51.5265, lng: -0.078 },
]
