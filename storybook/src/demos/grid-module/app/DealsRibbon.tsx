import { DatasetControl, IRibbon, IRibbonCommand, useDataProvider } from '@talxis/base-controls'

const WON_STAGE = 4

//commands for the selected deals
export const DealsRibbon = () => {
    const provider = useDataProvider()

    //runs again on every selection
    const loadCommands = async (ribbon: IRibbon): Promise<IRibbonCommand[]> => {
        const openDeals = provider.getSelectedRecordIds().map(id => provider.getRecordsMap()[id]).filter(deal => Number(deal.getValue('stage')) !== WON_STAGE)
        const markWon = async () => {
            openDeals.forEach(deal => deal.setValue('stage', WON_STAGE))
            await provider.save(openDeals)
            //the selected deals are won now
            await ribbon.reload()
        }
        return openDeals.length > 0 ? [{ id: 'markWon', label: `Mark ${openDeals.length} as won`, icon: { name: 'Trophy2' }, onExecute: markWon }] : []
    }

    //Save, Discard changes and Refresh come built in
    return <DatasetControl.Ribbon onLoad={loadCommands} />
}
