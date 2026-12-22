import type { IGanttModule } from '@talxis/frontend'

declare module '@talxis/frontend' {
    interface IGanttModuleMap {
        chartText: void
    }
}

const escape = (text: string) => text.replace(/[&<>"]/g, char => `&#${char.charCodeAt(0)};`)

export const chartTextModule: IGanttModule<'chartText'> = {
    name: 'chartText',
    onLoad: gantt => {
        gantt.tasks.hooks.task.add((task, { record }) => {
            task.owner = record.getFormattedValue('owner')
        })
        gantt.hooks.chartConfig.add(chart => {
            chart.templates.rightside_text = (start, end, task) => task.owner ? `<span class="owner">${escape(task.owner)}</span>` : ''
        })
        gantt.theme.hooks.styles.add((result, theme) => {
            result.styles.push({ '.owner': { color: theme.semanticColors.bodyText, fontSize: 12 } })
        })
    },
}
