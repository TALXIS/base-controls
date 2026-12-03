import dayjs from 'dayjs'
import type { IGanttModule } from '@talxis/base-controls/gantt'

declare module '@talxis/base-controls/gantt' {
    interface IGanttModuleMap {
        chartText: void
    }
}

const escape = (text: string) => text.replace(/[&<>"]/g, char => `&#${char.charCodeAt(0)};`)

export const createChartTextModule = (planStart: string): IGanttModule<'chartText'> => ({
    name: 'chartText',
    onLoad: gantt => {
        gantt.services.observe('tasks', tasks => tasks.hooks.task.add((task, { record }) => {
            task.owner = record.getFormattedValue('owner')
        }))
        gantt.hooks.chartConfig.add(chart => {
            chart.templates.rightside_text = (start, end, task) => task.owner ? `<span class="owner">${escape(task.owner)}</span>` : ''
        })
        gantt.services.observe('zooming', zooming => zooming.hooks.scaleLabel.add((result, { date, unit, step }) => {
            const week = Math.round(dayjs(date).diff(planStart, 'day') / 7) + 1
            if (unit === 'week' && week >= 1) {
                result.label = step === 1 ? `Week ${week}` : `Weeks ${week}–${week + step - 1}`
            }
        }))
        gantt.theme.hooks.styles.add((result, theme) => {
            result.styles.push({ '.owner': { color: theme.palette.neutralSecondary, fontSize: 12 } })
        })
    },
})
