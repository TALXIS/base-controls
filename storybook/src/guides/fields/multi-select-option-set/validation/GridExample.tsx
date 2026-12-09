import React from 'react'
import { Stack } from '@fluentui/react'
import { Form, MultiSelectOptionSet, usePcfContext } from '@talxis/base-controls'
import { DAYS } from './days'

//RequiredLevelEnum.ApplicationRequired
const REQUIRED = 2
const MAX_DAYS = 3

const getDaysError = (days: number[] | null) => {
    if (!days?.length) {
        return 'Pick at least one delivery day.'
    }
    return days.length > MAX_DAYS ? `We deliver on ${MAX_DAYS} days a week at most.` : undefined
}

const GridExample = () => {
    const context = usePcfContext()
    const [days, setDays] = React.useState<number[] | null>([1, 2, 3, 5])
    const error = getDaysError(days)
    return <Stack styles={{ root: { maxWidth: 420 } }}>
        <Form.Ui.Section label='Fresh produce plan'>
            <Form.Ui.Cell label='Delivery days' requiredLevel={REQUIRED}>
                <MultiSelectOptionSet
                    context={context}
                    parameters={{
                        value: { raw: days, attributes: { Options: DAYS }, error: !!error, errorMessage: error },
                        ShowErrorMessage: { raw: true },
                    }}
                    onNotifyOutputChanged={outputs => setDays(outputs.value ?? null)} />
            </Form.Ui.Cell>
        </Form.Ui.Section>
    </Stack>
}
