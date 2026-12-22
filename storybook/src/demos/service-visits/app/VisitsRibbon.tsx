import { DatasetControl, useDataProvider } from '@talxis/frontend'
import type { IRibbonCommand } from '@talxis/frontend'
import { TECHNICIANS, VISITS } from './visits'

//the ribbon calls onLoad again on every selection
export const VisitsRibbon = () => {
    const provider = useDataProvider()

    const countVisits = (technician: number) => VISITS.filter(visit => visit.technician === technician).length

    const assign = async (technician: number) => {
        const visits = provider.getSelectedRecordIds().map(id => provider.getRecordsMap()[id])
        visits.forEach(visit => visit.setValue('technician', technician))
        await provider.save(visits)
        provider.setSelectedRecordIds([])
    }

    const onLoad = (): IRibbonCommand[] => {
        const count = provider.getSelectedRecordIds().length
        return count === 0 ? [] : [{
            id: 'assign',
            label: `Assign ${count} to…`,
            icon: { name: 'AddFriend' },
            commands: TECHNICIANS.map(technician => ({
                id: `assign${technician.Value}`,
                label: `${technician.Label}, ${countVisits(technician.Value)} today`,
                onExecute: () => assign(technician.Value),
            })),
        }]
    }

    return <DatasetControl.Ribbon onLoad={onLoad} />
}
