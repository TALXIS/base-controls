import { DatasetControl, IRibbon, IRibbonCommand, useDataProvider } from '@talxis/base-controls'
import { isClosed, WON } from './deals'

/** The ribbon, with a command that marks the selected open deals as won. */
export const DealsRibbon = () => {
    const provider = useDataProvider()

    //runs again on every selection
    const loadCommands = async (ribbon: IRibbon): Promise<IRibbonCommand[]> => {
        const openDeals = provider.getSelectedRecordIds().map(id => provider.getRecordsMap()[id]).filter(deal => !isClosed(deal))
        const markWon = async () => {
            openDeals.forEach(deal => deal.setValue('stage', WON))
            await provider.save(openDeals)
            //the selected deals are won now
            await ribbon.reload()
        }
        return openDeals.length > 0 ? [{ id: 'markWon', label: `Mark ${openDeals.length} as won`, icon: { name: 'Trophy2' }, onExecute: markWon }] : []
    }

    //Save, Discard changes and Refresh come built in
    return <DatasetControl.Ribbon onLoad={loadCommands} />
}
