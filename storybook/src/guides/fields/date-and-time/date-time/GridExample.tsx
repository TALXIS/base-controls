import React from 'react'
import dayjs from 'dayjs'
import { Form, DateTime, Duration, usePcfContext } from '@talxis/frontend'

const GridExample = () => {
    const context = usePcfContext()
    const readOnlyContext = { ...context, mode: { ...context.mode, isControlDisabled: true } }
    const [starts, setStarts] = React.useState<Date | null>(dayjs().add(1, 'month').date(16).hour(9).minute(30).toDate())
    const [minutes, setMinutes] = React.useState<number | null>(120)
    const ends = starts instanceof Date && typeof minutes === 'number' ? dayjs(starts).add(minutes, 'minute').toDate() : null
    return <Form.Ui.Section label="Project kick-off" cellLabelPosition="Top">
        <Form.Ui.Cell id="starts" label="Starts at">
            <DateTime
                context={context}
                parameters={{ value: { raw: starts, attributes: { Format: 'DateAndTime', Behavior: 1 } } }}
                onNotifyOutputChanged={outputs => setStarts(outputs.value ?? null)} />
        </Form.Ui.Cell>
        <Form.Ui.Cell id="length" label="Lasts">
            <Duration
                context={context}
                parameters={{ value: { raw: minutes } }}
                onNotifyOutputChanged={outputs => setMinutes(outputs.value ?? null)} />
        </Form.Ui.Cell>
        <Form.Ui.Cell id="ends" label="Ends at">
            <DateTime
                context={readOnlyContext}
                parameters={{ value: { raw: ends, attributes: { Format: 'DateAndTime', Behavior: 1 } } }} />
        </Form.Ui.Cell>
    </Form.Ui.Section>
}
