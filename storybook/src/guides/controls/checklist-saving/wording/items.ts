import { DataTypes, MemoryDataProvider } from '@talxis/base-controls/data'

export const createStepsProvider = () => new MemoryDataProvider({
    dataSource: [
        { stepid: '1', name: 'Grind 18 g of beans, fine', completed: true, stackrank: '0|100000:' },
        { stepid: '2', name: 'Tamp the grounds level', completed: true, stackrank: '0|200000:' },
        { stepid: '3', name: 'Pull the shot for 28 seconds', completed: false, stackrank: '0|300000:' },
        { stepid: '4', name: 'Steam 150 ml of milk', completed: false, stackrank: '0|400000:' },
        { stepid: '5', name: 'Pour and draw a heart', completed: false, stackrank: '0|500000:' },
    ],
    metadata: { PrimaryIdAttribute: 'stepid', PrimaryNameAttribute: 'name', LogicalName: 'recipestep' },
    columns: [
        { name: 'name', displayName: 'Step', dataType: DataTypes.SingleLineText, visualSizeFactor: 320 },
        { name: 'completed', displayName: 'Done', dataType: DataTypes.TwoOptions },
        { name: 'stackrank', displayName: 'Rank', dataType: DataTypes.SingleLineText },
    ],
})
