import dayjs from 'dayjs'
import { DataTypes, DateTimeBehavior, IRecord, MemoryDataProvider } from '@talxis/frontend/data'

const daysFromNow = (days: number) => dayjs().add(days, 'day').format('YYYY-MM-DD')

const LATE = 3

export const STATUSES = [
    { Value: 1, Label: 'On time', Color: '#107c10' },
    { Value: 2, Label: 'At risk', Color: '#c19c00' },
    { Value: LATE, Label: 'Late', Color: '#d13438' },
    { Value: 4, Label: 'Finished', Color: '#605e5c' },
]

const SITES = [
    { id: 's1', name: 'Riverside School', status: 1, progress: 64, manager: 'Priya Shah', handover: daysFromNow(75), lat: 51.4720, lng: -0.1700 },
    { id: 's2', name: 'Elm Street Clinic', status: LATE, progress: 71, manager: 'Tom Reid', handover: daysFromNow(-9), lat: 51.5390, lng: -0.1420 },
    { id: 's3', name: 'Harbour Flats', status: 2, progress: 38, manager: 'Priya Shah', handover: daysFromNow(120), lat: 51.5010, lng: -0.0180 },
    { id: 's4', name: 'City Library', status: 1, progress: 22, manager: 'Owen Clark', handover: daysFromNow(210), lat: 51.5130, lng: -0.0890 },
    { id: 's5', name: 'Mill Lane Depot', status: 4, progress: 100, manager: 'Tom Reid', handover: daysFromNow(-40), lat: 51.5480, lng: -0.0550 },
    { id: 's6', name: 'Castle Bridge', status: 1, progress: 85, manager: 'Owen Clark', handover: daysFromNow(30), lat: 51.4880, lng: -0.1050 },
    { id: 's7', name: 'Park Road Houses', status: 2, progress: 55, manager: 'Priya Shah', handover: daysFromNow(60), lat: 51.5250, lng: -0.2000 },
]

export const getStatus = (site: IRecord) => STATUSES.find(status => status.Value === Number(site.getValue('status')))
export const isLate = (site: IRecord) => Number(site.getValue('status')) === LATE

export const loadSites = async () => ({
    provider: new MemoryDataProvider({
        dataSource: SITES,
        metadata: { PrimaryIdAttribute: 'id', PrimaryNameAttribute: 'name', LogicalName: 'site' },
        columns: [
            { name: 'name', displayName: 'Site', dataType: DataTypes.SingleLineText, isPrimary: true },
            { name: 'status', displayName: 'Status', dataType: DataTypes.OptionSet, metadata: { OptionSet: STATUSES } },
            { name: 'progress', displayName: 'Progress (%)', dataType: DataTypes.WholeNone },
            { name: 'manager', displayName: 'Site manager', dataType: DataTypes.SingleLineText },
            { name: 'handover', displayName: 'Handover', dataType: DataTypes.DateAndTimeDateOnly, metadata: { Behavior: DateTimeBehavior.DateOnly } },
            { name: 'lat', displayName: 'Latitude', dataType: DataTypes.Decimal, isHidden: true },
            { name: 'lng', displayName: 'Longitude', dataType: DataTypes.Decimal, isHidden: true },
        ],
    }),
})
