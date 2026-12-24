import React from 'react'
import { DatasetControl, IRibbonCommand, useDatasetControl } from '@talxis/frontend'
import { APPROVED, REJECTED } from './requests'

export const ApprovalRibbon = () => {
    const { provider, notifications } = useDatasetControl()

    const decide = async (status: number, text: string) => {
        const requests = provider.getSelectedRecordIds().map(id => provider.getRecordsMap()[id])
        requests.forEach(request => request.setValue('status', status))
        await provider.save(requests)
        provider.clearSelectedRecordIds()
        await provider.refresh()
        notifications.add({ id: 'decision', level: 'SUCCESS', text: `${requests.length} requests ${text}.`, onDismiss: () => notifications.remove('decision') })
    }

    //asked again whenever the selection changes
    const onLoad = (): IRibbonCommand[] => {
        if (provider.getSelectedRecordIds().length === 0) {
            return []
        }
        return [
            { id: 'approve', label: 'Approve', icon: { name: 'Accept' }, onExecute: () => decide(APPROVED, 'approved') },
            { id: 'reject', label: 'Reject', icon: { name: 'Cancel' }, onExecute: () => decide(REJECTED, 'rejected') },
        ]
    }

    return <DatasetControl.Ribbon onLoad={onLoad} />
}
