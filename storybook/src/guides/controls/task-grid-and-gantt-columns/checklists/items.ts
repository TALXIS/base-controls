import type { IMemoryTaskChecklistItem } from '@talxis/base-controls'

//each task's items, in their order
export const ITEMS: IMemoryTaskChecklistItem[] = [
    { id: 'b1', taskId: 'beds', name: 'Fresh linen on every bed', isCompleted: true },
    { id: 'b2', taskId: 'beds', name: 'Two pillows per guest', isCompleted: true },
    { id: 'b3', taskId: 'beds', name: 'Throw on the suites', isCompleted: true },
    { id: 'm1', taskId: 'minibar', name: 'Water and juices', isCompleted: true },
    { id: 'm2', taskId: 'minibar', name: 'Local snacks', isCompleted: false },
    { id: 'm3', taskId: 'minibar', name: 'Price list in every room', isCompleted: false },
    { id: 'k1', taskId: 'booking', name: 'Connect the room types', isCompleted: true },
    { id: 'k2', taskId: 'booking', name: 'Take a test booking', isCompleted: false },
    { id: 's1', taskId: 'staff', name: 'Check-in in under five minutes', isCompleted: false },
    { id: 's2', taskId: 'staff', name: 'Know the fire exits', isCompleted: false },
]
