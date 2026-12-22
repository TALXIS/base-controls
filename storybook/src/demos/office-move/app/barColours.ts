import type { IGanttModule } from '@talxis/frontend'

declare module '@talxis/frontend' {
    interface IGanttModuleMap {
        barColours: void
    }
}

/** Draws each bar in the colour of the task's first tag. */
export const barColours: IGanttModule<'barColours'> = {
    name: 'barColours',
    onLoad: gantt => {
        gantt.tasks.hooks.task.add((task, { record }) => {
            task.color = record.getValue('tags')?.[0]?.data?.color
        })
    },
}
