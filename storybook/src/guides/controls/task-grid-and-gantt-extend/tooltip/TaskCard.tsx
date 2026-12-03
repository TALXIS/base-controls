import React from 'react'
import { TaskTooltip } from '@talxis/base-controls/gantt'

export const TaskCard = () => <TaskTooltip.Callout>
    <TaskTooltip.Header />
    <TaskTooltip.Body>
        <TaskTooltip.FieldList>
            <TaskTooltip.Field columnName='owner' iconName='Contact' />
            <TaskTooltip.Field columnName='reviewer' iconName='ReviewSolid' />
            <TaskTooltip.Progress />
        </TaskTooltip.FieldList>
    </TaskTooltip.Body>
    <TaskTooltip.Footer>
        <TaskTooltip.FieldList>
            <TaskTooltip.DateRange />
        </TaskTooltip.FieldList>
    </TaskTooltip.Footer>
</TaskTooltip.Callout>
