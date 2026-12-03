import { ClientSideGrid, createEditingModule, createRowSelectionModule, createSortingModule, DatasetControl } from '@talxis/base-controls'
import { closedDealsModule } from './closedDeals'
import { loadDeals } from './deals'
import { DealsRibbon } from './DealsRibbon'
import { unsavedChangesModule } from './unsavedChanges'

const GridExample = () => <DatasetControl onLoad={loadDeals} height='480px'>
    <DatasetControl.Header>
        <DatasetControl.Header.End>
            <DealsRibbon />
        </DatasetControl.Header.End>
    </DatasetControl.Header>
    <DatasetControl.Body>
        {/* your modules go in beside the built-in ones */}
        <ClientSideGrid modules={[createRowSelectionModule({ mode: 'multiple' }), createEditingModule(), createSortingModule(), closedDealsModule, unsavedChangesModule]} />
    </DatasetControl.Body>
</DatasetControl>
