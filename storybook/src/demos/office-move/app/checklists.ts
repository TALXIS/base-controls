import type { IMemoryTaskChecklistItem } from '@talxis/base-controls'

//each item names the task it belongs to
export const CHECKLISTS: IMemoryTaskChecklistItem[] = [
    { id: 'rent', taskId: 'lease', name: 'Agree the rent', isCompleted: true },
    { id: 'lawyer', taskId: 'lease', name: 'Have the lawyer read the contract', isCompleted: true },
    { id: 'sign', taskId: 'lease', name: 'Sign and send the lease back', isCompleted: true },
    { id: 'survey', taskId: 'network', name: 'Survey the cabling', isCompleted: true },
    { id: 'switches', taskId: 'network', name: 'Fit the switches and access points', isCompleted: false },
    { id: 'wifi', taskId: 'network', name: 'Test the Wi-Fi on every floor', isCompleted: false },
    { id: 'printers', taskId: 'network', name: 'Connect the printers', isCompleted: false },
    { id: 'keys', taskId: 'movein', name: 'Hand out the keys', isCompleted: false },
    { id: 'boxes', taskId: 'movein', name: 'Unpack the boxes', isCompleted: false },
    { id: 'laptops', taskId: 'movein', name: 'Check every laptop and phone works', isCompleted: false },
]
