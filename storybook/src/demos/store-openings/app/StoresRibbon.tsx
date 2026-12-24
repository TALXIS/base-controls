import { DatasetControl, useDataProvider, useDatasetControl } from '@talxis/frontend'
import type { IRibbonCommand } from '@talxis/frontend'
import { OPEN } from './stores'

//DatasetControl.Ribbon calls onLoad again on every selection
export const StoresRibbon = () => {
    const provider = useDataProvider()
    const control = useDatasetControl()

    const markOpen = async (storeIds: string[]) => {
        const stores = storeIds.map(id => provider.getRecordsMap()[id])
        stores.forEach(store => store.setValue('status', OPEN))
        await provider.save(stores)
        //the same selection now has other commands
        await control.ribbon.reload()
    }

    const onLoad = (): IRibbonCommand[] => {
        const notOpenIds = provider.getSelectedRecordIds().filter(id => Number(provider.getRecordsMap()[id].getValue('status')) !== OPEN)
        return notOpenIds.length > 0 ? [{ id: 'markOpen', label: 'Mark ' + notOpenIds.length + ' as open', icon: { name: 'Shop' }, onExecute: () => markOpen(notOpenIds) }] : []
    }

    //Save and Discard changes act on every unsaved store
    return <DatasetControl.Ribbon enableSave enableDiscard onLoad={onLoad} />
}
