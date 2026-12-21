import React from 'react'
import { Stack } from '@fluentui/react'
import { Form, Duration, TextField, usePcfContext } from '@talxis/base-controls'

const MAX_MINUTES = 4 * 60

const getLengthError = (minutes: number | string | null) => {
    if (typeof minutes === 'string') {
        return 'Enter a duration, such as 45 minutes or 2 hours.'
    }
    return minutes !== null && minutes > MAX_MINUTES ? 'A workshop lasts 4 hours at most.' : undefined
}

const GridExample = () => {
    const context = usePcfContext()
    const [title, setTitle] = React.useState<string | null>('Latte art for beginners')
    const [minutes, setMinutes] = React.useState<number | string | null>(300)
    const error = getLengthError(minutes)
    return <Stack styles={{ root: { maxWidth: 480 } }}>
        <Form.Ui.Section label="New workshop">
            <Form.Ui.Cell id="title" label="Title">
                <TextField
                    context={context}
                    parameters={{ value: { raw: title, type: 'SingleLine.Text' } }}
                    onNotifyOutputChanged={outputs => setTitle(outputs.value || null)} />
            </Form.Ui.Cell>
            <Form.Ui.Cell id="length" label="Length">
                <Duration
                    context={context}
                    parameters={{
                        value: { raw: typeof minutes === 'number' ? minutes : null, error: !!error, errorMessage: error },
                        ShowErrorMessage: { raw: true },
                    }}
                    onNotifyOutputChanged={outputs => setMinutes(outputs.value ?? null)} />
            </Form.Ui.Cell>
        </Form.Ui.Section>
    </Stack>
}
