import dayjs from 'dayjs'
import { DataTypes, MemoryDataProvider } from '@talxis/base-controls/data'

const weeksFromNow = (weeks: number) => dayjs().add(weeks, 'week').format('YYYY-MM-DD')

export const STATUSES = [
    { Value: 1, Label: 'Open', Color: '#107c10' },
    { Value: 2, Label: 'Opening soon', Color: '#0078d4' },
    { Value: 3, Label: 'Planned', Color: '#8a8886' },
]

const STORES = [
    { id: 's1', name: 'Manchester Arndale', city: 'Manchester', manager: 'Priya Shah', openedon: '2019-03-14', sizesqm: 420, status: 1, lat: 53.4831, lng: -2.2400 },
    { id: 's2', name: 'Leeds Trinity', city: 'Leeds', manager: 'Tom Hughes', openedon: '2020-10-02', sizesqm: 310, status: 1, lat: 53.7958, lng: -1.5446 },
    { id: 's3', name: 'Birmingham Bullring', city: 'Birmingham', manager: 'Grace Okafor', openedon: weeksFromNow(6), sizesqm: 520, status: 2, lat: 52.4776, lng: -1.8946 },
    { id: 's4', name: 'Bristol Cabot Circus', city: 'Bristol', manager: 'Owen Price', openedon: '2018-06-09', sizesqm: 380, status: 1, lat: 51.4585, lng: -2.5843 },
    { id: 's5', name: 'Glasgow Buchanan', city: 'Glasgow', manager: 'Isla Campbell', openedon: weeksFromNow(30), sizesqm: 450, status: 3, lat: 55.8628, lng: -4.2518 },
    { id: 's6', name: 'London Covent Garden', city: 'London', manager: 'Amelia Clarke', openedon: '2017-09-21', sizesqm: 610, status: 1, lat: 51.5117, lng: -0.1240 },
    { id: 's7', name: 'Cardiff St David\'s', city: 'Cardiff', manager: 'Rhys Evans', openedon: weeksFromNow(10), sizesqm: 290, status: 2, lat: 51.4797, lng: -3.1745 },
]

export const loadStores = async () => ({
    provider: new MemoryDataProvider({
        dataSource: STORES,
        metadata: { PrimaryIdAttribute: 'id', PrimaryNameAttribute: 'name', LogicalName: 'store' },
        columns: [
            { name: 'name', displayName: 'Store', dataType: DataTypes.SingleLineText, isPrimary: true },
            { name: 'city', displayName: 'City', dataType: DataTypes.SingleLineText },
            { name: 'manager', displayName: 'Manager', dataType: DataTypes.SingleLineText },
            { name: 'openedon', displayName: 'Opening date', dataType: DataTypes.DateAndTimeDateOnly },
            { name: 'sizesqm', displayName: 'Floor space (m²)', dataType: DataTypes.WholeNone },
            { name: 'status', displayName: 'Status', dataType: DataTypes.OptionSet, metadata: { OptionSet: STATUSES } },
            { name: 'lat', displayName: 'Latitude', dataType: DataTypes.Decimal, isHidden: true },
            { name: 'lng', displayName: 'Longitude', dataType: DataTypes.Decimal, isHidden: true },
        ],
    }),
})
