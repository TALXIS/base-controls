import React from 'react'
import { AppThemeProvider, ClientSideGrid, DatasetControl, PcfContextProvider } from '@talxis/base-controls'
import { DataTypes, MemoryDataProvider } from '@talxis/client-libraries'

const DEALS = [
    { dealid: 'd1', name: 'Contoso: CRM rollout', value: 4000, stage: 1 },
    { dealid: 'd2', name: 'Fabrikam: Support renewal', value: 21500, stage: 2 },
    { dealid: 'd3', name: 'Northwind: Data migration', value: 9000, stage: 3 },
    { dealid: 'd4', name: 'Litware: Licence upgrade', value: 14000, stage: 2 },
]

const loadDeals = async () => ({
    provider: new MemoryDataProvider({
        dataSource: DEALS,
        metadata: { PrimaryIdAttribute: 'dealid', PrimaryNameAttribute: 'name', LogicalName: 'deal' },
        columns: [
            { name: 'name', displayName: 'Deal', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 260 },
            { name: 'value', displayName: 'Value', dataType: DataTypes.Currency, visualSizeFactor: 140 },
            { name: 'stage', displayName: 'Stage', dataType: DataTypes.OptionSet, visualSizeFactor: 140, metadata: { OptionSet: [
                { Value: 1, Label: 'Qualify', Color: '#605e5c' },
                { Value: 2, Label: 'Propose', Color: '#0f6cbd' },
                { Value: 3, Label: 'Won', Color: '#107c10' },
            ] } },
        ],
    }),
})

const GridExample = () => <PcfContextProvider>
    <AppThemeProvider>
        <DatasetControl onLoad={loadDeals} height='240px'>
            <DatasetControl.Body>
                <ClientSideGrid enableOptionSetColors />
            </DatasetControl.Body>
        </DatasetControl>
    </AppThemeProvider>
</PcfContextProvider>
