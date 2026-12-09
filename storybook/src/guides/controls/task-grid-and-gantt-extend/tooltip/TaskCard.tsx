import React from 'react'
import { TaskGantt } from '@talxis/base-controls/gantt'

export const TaskCard = () => <TaskGantt.TaskTooltip.Callout>
    <TaskGantt.TaskTooltip.Header />
    <TaskGantt.TaskTooltip.Ui.Body>
        <TaskGantt.TaskTooltip.FieldList>
            <TaskGantt.TaskTooltip.Field columnName='owner' iconName='Contact' />
            <TaskGantt.TaskTooltip.Field columnName='reviewer' iconName='ReviewSolid' />
            <TaskGantt.TaskTooltip.Progress />
        </TaskGantt.TaskTooltip.FieldList>
    </TaskGantt.TaskTooltip.Ui.Body>
    <TaskGantt.TaskTooltip.Ui.Footer>
        <TaskGantt.TaskTooltip.FieldList>
            <TaskGantt.TaskTooltip.DateRange />
        </TaskGantt.TaskTooltip.FieldList>
    </TaskGantt.TaskTooltip.Ui.Footer>
</TaskGantt.TaskTooltip.Callout>
