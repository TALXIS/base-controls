import React from 'react'
import { PanelType } from '@fluentui/react'
import { createAggregationModule, createEditingModule, createFilteringModule, createSortingModule, DatasetControl, Form, Grid, Panel, usePcfContext } from '@talxis/frontend'
import type { IGrid } from '@talxis/frontend'
import { DataTypes, MemoryDataProvider } from '@talxis/frontend/data'
import type { IColumn, IRecord } from '@talxis/frontend/data'

const INDUSTRIES = [
    { Value: 1, Label: 'Retail', Color: '' },
    { Value: 2, Label: 'Manufacturing', Color: '' },
    { Value: 3, Label: 'Software', Color: '' },
    { Value: 4, Label: 'Logistics', Color: '' },
    { Value: 5, Label: 'Healthcare', Color: '' },
]

const STATUSES = [
    { Value: 1, Label: 'Prospect', Color: '#0f6cbd' },
    { Value: 2, Label: 'Customer', Color: '#107c10' },
    { Value: 3, Label: 'On hold', Color: '#c19c00' },
    { Value: 4, Label: 'Lost', Color: '#a4262c' },
]

const COMPANIES = [
    { id: '1', name: 'Adventure Works', industry: 2, status: 2, revenue: 9100000, contact: 'Joan Clarke', city: 'London', email: 'joan@example.com', notes: 'Wants a quote for the second plant.' },
    { id: '2', name: 'Alpine Ski House', industry: 1, status: 1, revenue: 2300000, contact: 'Emmy Noether', city: 'Innsbruck', email: 'emmy@example.com', notes: 'Decides before the winter season.' },
    { id: '3', name: 'Blue Yonder Airlines', industry: 4, status: 2, revenue: 18600000, contact: 'Mary Jackson', city: 'Seattle', email: 'mary@example.com', notes: 'Contract renewed for two years.' },
    { id: '4', name: 'Contoso', industry: 3, status: 2, revenue: 8400000, contact: 'Ada Lovelace', city: 'London', email: 'ada@example.com', notes: 'Interested in training for new staff.' },
    { id: '5', name: 'Fabrikam', industry: 2, status: 1, revenue: 12750000, contact: 'Grace Hopper', city: 'New York', email: 'grace@example.com', notes: 'Demo went well, send the offer.' },
    { id: '6', name: 'Fourth Coffee', industry: 1, status: 4, revenue: 860000, contact: 'Lise Meitner', city: 'Vienna', email: 'lise@example.com', notes: 'Chose a cheaper supplier.' },
    { id: '7', name: 'Litware', industry: 3, status: 3, revenue: 1950000, contact: 'Hedy Lamarr', city: 'Vienna', email: 'hedy@example.com', notes: 'Budget frozen until next quarter.' },
    { id: '8', name: 'Northwind Traders', industry: 4, status: 2, revenue: 5200000, contact: 'Alan Turing', city: 'London', email: 'alan@example.com', notes: 'Prefers to be reached by email.' },
    { id: '9', name: 'Proseware', industry: 5, status: 3, revenue: 2480000, contact: 'Katherine Johnson', city: 'New York', email: 'katherine@example.com', notes: 'Waiting for their legal review.' },
    { id: '10', name: 'Tailspin Toys', industry: 1, status: 1, revenue: 3600000, contact: 'Edsger Dijkstra', city: 'Rotterdam', email: 'edsger@example.com', notes: 'Met at the spring trade fair.' },
    { id: '11', name: 'Trey Research', industry: 5, status: 1, revenue: 4700000, contact: 'Rosalind Franklin', city: 'Cambridge', email: 'rosalind@example.com', notes: 'Asked for two references.' },
    { id: '12', name: 'Wide World Importers', industry: 4, status: 2, revenue: 15300000, contact: 'Dorothy Vaughan', city: 'Rotterdam', email: 'dorothy@example.com', notes: 'Opens a new warehouse this year.' },
]

const COLUMNS: IColumn[] = [
    { name: 'name', displayName: 'Company', dataType: DataTypes.SingleLineText, visualSizeFactor: 180, isPrimary: true, metadata: { RequiredLevel: 2 } },
    { name: 'industry', displayName: 'Industry', dataType: DataTypes.OptionSet, visualSizeFactor: 140, metadata: { OptionSet: INDUSTRIES } },
    { name: 'status', displayName: 'Status', dataType: DataTypes.OptionSet, visualSizeFactor: 120, metadata: { OptionSet: STATUSES } },
    { name: 'revenue', displayName: 'Annual revenue', dataType: DataTypes.Currency, visualSizeFactor: 170, metadata: { Precision: 0 }, aggregation: { aggregationFunction: 'sum' } },
    { name: 'contact', displayName: 'Main contact', dataType: DataTypes.SingleLineText, visualSizeFactor: 160 },
    { name: 'city', displayName: 'City', dataType: DataTypes.SingleLineText, visualSizeFactor: 110 },
    { name: 'email', displayName: 'Email', dataType: DataTypes.SingleLineEmail, isHidden: true },
    { name: 'notes', displayName: 'Notes', dataType: DataTypes.Multiple, isHidden: true },
]

const loadCompanies = async () => ({
    provider: new MemoryDataProvider({
        dataSource: COMPANIES,
        columns: COLUMNS,
        metadata: { PrimaryIdAttribute: 'id', PrimaryNameAttribute: 'name', LogicalName: 'company', QuickFindColumns: ['name', 'contact', 'city'] },
    }),
})

const GRID_MODULES = [createEditingModule({ enableAutoSave: true }), createSortingModule(), createFilteringModule(), createAggregationModule()]

const CompanyField = (props: { name: string }) => <Form.Field name={props.name}>
    <Form.Cell><Form.Control /></Form.Cell>
</Form.Field>

const CompanyPanel = (props: { company: IRecord; onClose: () => void }) => {
    const { company, onClose } = props
    const { navigation } = usePcfContext()

    const onDismiss = async (event?: { preventDefault: () => void }) => {
        //Fluent's panel closes itself otherwise
        event?.preventDefault()
        //a field writes typed text when it loses focus
        if (document.activeElement instanceof HTMLElement) {
            document.activeElement.blur()
        }
        if (company.isDirty()) {
            const { confirmed } = await navigation.openConfirmDialog({ title: 'Discard changes?', text: 'The company has unsaved changes.' })
            if (!confirmed) {
                return
            }
            company.clearChanges()
        }
        onClose()
    }

    return <Panel isOpen type={PanelType.medium} headerText={company.getNamedReference().name} closeButtonAriaLabel='Close' onDismiss={onDismiss}>
        <Form.Root onLoad={async () => ({ record: company })} onAfterSave={({ success }) => { if (success) onClose() }}>
            <Form.Ribbon />
            <Form.Notifications />
            <Form.Section label='Details' layout={{ lg: 1 }}>
                <CompanyField name='name' />
                <CompanyField name='industry' />
                <CompanyField name='status' />
                <CompanyField name='revenue' />
                <CompanyField name='city' />
            </Form.Section>
            <Form.Section label='Contact' layout={{ lg: 1 }}>
                <CompanyField name='contact' />
                <CompanyField name='email' />
                <CompanyField name='notes' />
            </Form.Section>
        </Form.Root>
    </Panel>
}

const GridExample = () => {
    const [openedCompany, setOpenedCompany] = React.useState<IRecord>()

    const onGridSetup = (grid: IGrid) => {
        //a cell would keep the record of the previous load
        grid.events.addEventListener('onDataLoaded', () => grid.services.get('gridApi').redrawRows())
        grid.hooks.openRecord.add(request => {
            request.isHandled = true
            setOpenedCompany(request.record)
        })
    }

    return <>
        <DatasetControl.Root onLoad={loadCompanies} height='520px'>
            <DatasetControl.Header>
                <DatasetControl.Header.End>
                    <DatasetControl.Ribbon />
                    <DatasetControl.QuickFind />
                </DatasetControl.Header.End>
            </DatasetControl.Header>
            <DatasetControl.Notifications />
            <DatasetControl.Body>
                <Grid.ClientSide enableOptionSetColors onSetup={onGridSetup} modules={GRID_MODULES} />
            </DatasetControl.Body>
        </DatasetControl.Root>
        {openedCompany && <CompanyPanel company={openedCompany} onClose={() => setOpenedCompany(undefined)} />}
    </>
}
