import type { IGridExampleFile } from '../../../grid/GridLivePreview'

export const GRID_EXAMPLE_FILE: IGridExampleFile = {
    name: 'GridExample.tsx',
    code: `import { createDealViewDataModule, loadDeals } from './views'
import { createDealUserQueriesModule } from './userQueries'
import { DealsBody } from './DealsBody'

const GridExample = () => {
    const datasetControlModules = React.useMemo(() => [createDealUserQueriesModule(), createDealViewDataModule()], [])

    return <DatasetControl.Root modules={datasetControlModules} onLoad={loadDeals} stateKey='scratch-user-queries' height='600px'>
        <DatasetControl.Header>
            <DatasetControl.Header.Start>
                <DatasetControl.ViewSwitcher enableSetDefault>
                    <DatasetControl.UserQueries.Root />
                </DatasetControl.ViewSwitcher>
            </DatasetControl.Header.Start>
            <DatasetControl.Header.End>
                <DatasetControl.EditColumns />
                <DatasetControl.QuickFind />
            </DatasetControl.Header.End>
        </DatasetControl.Header>
        <DatasetControl.Body>
            <DealsBody />
        </DatasetControl.Body>
    </DatasetControl.Root>
}
`,
}
