import React from 'react'
import { DefaultButton } from '@fluentui/react'
import { Grid, DatasetControl, IDatasetControlViewsStore } from '@talxis/frontend'
import { createStoresProvider } from './stores'
import { getView, VIEWS } from './views'

//stands in for your server
let defaultViewId = 'sunday'

const loadStores = async (): Promise<IDatasetControlViewsStore> => ({
    provider: createStoresProvider(),
    getViews: async () => VIEWS.map(view => ({ ...view, default: view.id === defaultViewId })),
    getView,
    setDefaultView: async viewId => {
        defaultViewId = viewId
    },
})

const GridExample = () => {
    const [opened, setOpened] = React.useState(1)
    return <>
        <DefaultButton iconProps={{ iconName: 'OpenPane' }} text='Open the list again' styles={{ root: { marginBottom: 12 } }} onClick={() => setOpened(opened + 1)} />
        <DatasetControl.Root key={opened} onLoad={loadStores}>
            <DatasetControl.Header>
                <DatasetControl.Header.Start>
                    <DatasetControl.ViewSwitcher enableSetDefault />
                </DatasetControl.Header.Start>
            </DatasetControl.Header>
            <DatasetControl.Body>
                <Grid.ClientSide />
            </DatasetControl.Body>
        </DatasetControl.Root>
    </>
}
