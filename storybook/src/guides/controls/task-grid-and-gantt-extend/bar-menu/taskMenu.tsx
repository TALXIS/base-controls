import React from 'react'
import { ContextualMenu } from '@talxis/base-controls'
import { IGanttModule, useGantt, useGanttService } from '@talxis/base-controls/gantt'
import { DirectionalHint, IContextualMenuItem } from '@fluentui/react'

declare module '@talxis/base-controls/gantt' {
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
        const eventId = chart.attachEvent('onContextMenu', (taskId, _linkId, event) => {
            if (taskId) {
                const { clientX, clientY } = event as MouseEvent
                event.preventDefault()
                setTarget({ taskId: String(taskId), left: clientX, top: clientY })
            }
            return true
        })
        return () => chart.detachEvent(eventId)
    }, [chart])

    const record = target && gantt.services.get('tasks').getRecord(target.taskId)
    if (!target || !record || !grid) {
        return null
    }
    const taskRuntime = gantt.getTaskRuntime()
    const items: IContextualMenuItem[] = [
        { key: 'subtask', text: 'Add a subtask', iconProps: { iconName: 'Add' }, onClick: () => { taskRuntime.tasks.create(target.taskId, { position: 'last' }) } },
        { key: 'done', text: 'Mark as done', iconProps: { iconName: 'CheckMark' }, disabled: Number(record.getValue('done')) === 100, onClick: () => { grid.services.get('fields').get(record, 'done').setValue(100) } },
        { key: 'delete', text: 'Delete', iconProps: { iconName: 'Delete' }, onClick: () => { taskRuntime.tasks.delete([target.taskId]) } },
    ]
    return <ContextualMenu target={{ left: target.left, top: target.top }} directionalHint={DirectionalHint.bottomLeftEdge} items={items} onDismiss={() => setTarget(undefined)} />
}

//a surface is drawn inside the Gantt, where its hooks can reach it
export const taskMenuModule: IGanttModule<'taskMenu'> = {
    name: 'taskMenu',
    onLoad: gantt => {
        gantt.surfaces.hooks.surfaces.add(surfaces => {
            surfaces.push({ key: 'taskMenu', onRender: () => <TaskMenu /> })
        })
    },
}
