import React from 'react'
import { ContextualMenu, IGanttModule, useGantt, useGanttService } from '@talxis/frontend'
import { DirectionalHint, IContextualMenuItem } from '@fluentui/react'

declare module '@talxis/frontend' {
    interface IGanttModuleMap {
        taskMenu: void
    }
}

interface IMenuTarget {
    taskId: string
    left: number
    top: number
}

const TaskMenu = () => {
    const gantt = useGantt()
    const chart = useGanttService('chart')
    const grid = useGanttService('grid')
    const [target, setTarget] = React.useState<IMenuTarget>()

    React.useEffect(() => {
        if (!chart) {
            return
        }
        const open = (taskId: string | number, event: Event) => {
            const { clientX, clientY } = event as MouseEvent
            event.preventDefault()
            setTarget({ taskId: String(taskId), left: clientX, top: clientY })
        }
        const eventIds = [
            chart.attachEvent('onTaskClick', (taskId, event) => {
                if (event) {
                    open(taskId, event)
                }
                return true
            }),
            chart.attachEvent('onContextMenu', (taskId, _linkId, event) => {
                if (taskId) {
                    open(taskId, event)
                }
                return true
            }),
        ]
        return () => eventIds.forEach(eventId => chart.detachEvent(eventId))
    }, [chart])

    const record = target && gantt.tasks.getRecord(target.taskId)
    if (!target || !record || !grid) {
        return null
    }
    const taskRuntime = gantt.getTaskRuntime()
    const items: IContextualMenuItem[] = [
        { key: 'subtask', text: 'Add a subtask', iconProps: { iconName: 'Add' }, onClick: () => { taskRuntime.tasks.create(target.taskId, { position: 'last' }) } },
        { key: 'done', text: 'Mark as done', iconProps: { iconName: 'CheckMark' }, disabled: Number(record.getValue('done')) === 100, onClick: () => { grid.fields.get(record, 'done').setValue(100) } },
        { key: 'delete', text: 'Delete', iconProps: { iconName: 'Delete' }, onClick: () => { taskRuntime.tasks.delete([target.taskId]) } },
    ]
    return <ContextualMenu target={{ left: target.left, top: target.top }} directionalHint={DirectionalHint.bottomLeftEdge} items={items} onDismiss={() => setTarget(undefined)} />
}

//a surface is drawn inside the Gantt, where its hooks can reach it
export const taskMenuModule: IGanttModule<'taskMenu'> = {
    name: 'taskMenu',
    onLoad: gantt => {
        gantt.hooks.surfaces.add(surfaces => {
            surfaces.push({ key: 'taskMenu', onRender: () => <TaskMenu /> })
        })
    },
}
