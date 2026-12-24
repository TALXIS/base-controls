import React from 'react'
import dayjs from 'dayjs'
import { Form, DateTime, Duration, usePcfContext } from '@talxis/frontend'

const getEndError = (start: Date | null, end: Date | null) => {
    if (!end) {
        return 'Enter the day the work ends.'
    }
    //a text that is not a date comes back as that text
    if (!(end instanceof Date)) {
        return 'Enter a date, such as 3/20/2027.'
    }
    return start && end < start ? 'The work cannot end before it starts.' : undefined
}

const nextMonth = dayjs().add(1, 'month').startOf('month')

const GridExample = () => {
    const context = usePcfContext()
    const readOnlyContext = { ...context, mode: { ...context.mode, isControlDisabled: true } }
    const [start, setStart] = React.useState<Date | null>(nextMonth.date(12).toDate())
    const [end, setEnd] = React.useState<Date | null>(nextMonth.date(5).toDate())
    const error = getEndError(start, end)
    const days = error ? null : dayjs(end).diff(start, 'day') + 1
    return <Form.Ui.Section label="Shop fit-out" cellLabelPosition="Top">
        <Form.Ui.Cell id="start" label="Starts on">
            <DateTime
                context={context}
                parameters={{ value: { raw: start, attributes: { Format: 'DateOnly', Behavior: 2 } } }}
                onNotifyOutputChanged={outputs => setStart(outputs.value ?? null)} />
        </Form.Ui.Cell>
        <Form.Ui.Cell id="end" label="Ends on">
            <DateTime
                context={context}
                parameters={{
                    value: { raw: end, attributes: { Format: 'DateOnly', Behavior: 2 }, error: !!error, errorMessage: error },
                    ShowErrorMessage: { raw: true },
                }}
                onNotifyOutputChanged={outputs => setEnd(outputs.value ?? null)} />
        </Form.Ui.Cell>
        <Form.Ui.Cell id="length" label="Takes">
            <Duration context={readOnlyContext} parameters={{ value: { raw: days === null ? null : days * 24 * 60 } }} />
        </Form.Ui.Cell>
    </Form.Ui.Section>
}
