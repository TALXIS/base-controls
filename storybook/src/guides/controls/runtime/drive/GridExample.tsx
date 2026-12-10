import React from 'react'
import { CommandBar, ICommandBarItemProps, Stack, Text } from '@fluentui/react'
import { Grid, DatasetControl, IDatasetControl, IDatasetControlView, IDatasetControlViewDefinition } from '@talxis/base-controls'
import { IDataProvider, Operators, Type } from '@talxis/base-controls/data'
import { createShipmentsProvider, DELAYED } from './shipments'

const VIEWS: IDatasetControlView[] = [
    { id: 'all', name: 'All shipments', default: true },
    { id: 'delayed', name: 'Delayed shipments' },
]

const getView = async (viewId: string, provider: IDataProvider): Promise<IDatasetControlViewDefinition> => {
    if (viewId === 'delayed') {
        provider.setFiltering({ filterOperator: Type.And.Value, conditions: [{ attributeName: 'status', conditionOperator: Operators.Equal.Value, value: String(DELAYED) }] })
    }
    return { columns: [{ name: 'reference' }, { name: 'customer' }, { name: 'destination' }, { name: 'status' }, { name: 'due' }] }
}

const GridExample = () => {
    const [control, setControl] = React.useState<IDatasetControl>()
    const [, setRevision] = React.useState(0)
    const rerender = () => setRevision(revision => revision + 1)

    //a new control for every load, so keep the latest
    const onSetup = (control: IDatasetControl) => {
        setControl(control)
        control.lifecycle.events.addEventListener('onStatusChanged', rerender)
        control.parts.observe('pagination', pagination => pagination.events.addEventListener('onPagingChanged', rerender))
    }

    const isReady = control?.lifecycle.getStatus() === 'ready'
    const pagination = control?.parts.find('pagination')
    const summary = isReady && pagination
        ? `${control!.getView()?.name}, page ${pagination.getPageNumber()} of ${pagination.getPageCount()}`
        : 'Loading...'

    const commands: ICommandBarItemProps[] = [
        { key: 'delayed', text: 'Delayed only', iconProps: { iconName: 'Warning' }, disabled: !isReady, onClick: () => { control!.loadView('delayed') } },
        { key: 'all', text: 'All shipments', iconProps: { iconName: 'BulletedList' }, disabled: !isReady, onClick: () => { control!.loadView('all') } },
        { key: 'find', text: 'Find Contoso', iconProps: { iconName: 'Search' }, disabled: !isReady, onClick: () => {
            control!.quickFind.setQuery('Contoso')
            control!.quickFind.search()
        } },
        { key: 'next', text: 'Next page', iconProps: { iconName: 'Forward' }, disabled: !isReady || !pagination?.canMoveNext(), onClick: () => control!.pagination.moveNext() },
    ]
    const summaryItem: ICommandBarItemProps = { key: 'summary', onRender: () => <Text styles={{ root: { alignSelf: 'center', padding: '0 8px' } }}>{summary}</Text> }

    return <Stack tokens={{ childrenGap: 8 }}>
        <CommandBar items={commands} farItems={[summaryItem]} styles={{ root: { padding: 0 } }} />
        <DatasetControl.Root onSetup={onSetup} onLoad={async () => ({ provider: createShipmentsProvider(5), getViews: async () => VIEWS, getView })}>
            <DatasetControl.Header>
                <DatasetControl.Header.Start>
                    <DatasetControl.ViewSwitcher />
                </DatasetControl.Header.Start>
                <DatasetControl.Header.End>
                    <DatasetControl.QuickFind />
                </DatasetControl.Header.End>
            </DatasetControl.Header>
            <DatasetControl.Body>
                <Grid.ClientSide enableOptionSetColors />
            </DatasetControl.Body>
            <DatasetControl.Footer>
                <DatasetControl.Footer.End>
                    <DatasetControl.Pagination />
                </DatasetControl.Footer.End>
            </DatasetControl.Footer>
        </DatasetControl.Root>
    </Stack>
}
