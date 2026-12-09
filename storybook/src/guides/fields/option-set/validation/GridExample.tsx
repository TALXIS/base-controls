import React from 'react'
import { Stack } from '@fluentui/react'
import { Form, OptionSet, usePcfContext } from '@talxis/base-controls'
import { RETURN_REASONS } from './reasons'

//RequiredLevelEnum.ApplicationRequired
const REQUIRED = 2

const GridExample = () => {
    const context = usePcfContext()
    const [reason, setReason] = React.useState<number | null>(null)
    const error = reason === null ? 'Tell us why you are returning it.' : undefined
    return <Stack styles={{ root: { maxWidth: 420 } }}>
        <Form.Ui.Section label='Return a trail jacket'>
            <Form.Ui.Cell label='Reason' requiredLevel={REQUIRED}>
                <OptionSet
                    context={context}
                    parameters={{
                        value: { raw: reason, attributes: { Options: RETURN_REASONS }, error: !!error, errorMessage: error },
                        ShowErrorMessage: { raw: true },
                        EnableDeleteButton: { raw: true },
                    }}
                    onNotifyOutputChanged={outputs => setReason(outputs.value ?? null)} />
            </Form.Ui.Cell>
        </Form.Ui.Section>
    </Stack>
}
