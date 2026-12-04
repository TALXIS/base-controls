import React from 'react'
import { Stack } from '@fluentui/react'
import { FormUi, TextField, usePcfContext } from '@talxis/base-controls'

const MAX_LENGTH = 160

const GridExample = () => {
    const context = usePcfContext()
    const [message, setMessage] = React.useState<string | null>('Hi Lena, your 12 kg of Ethiopian beans are ready to collect.')
    return <Stack styles={{ root: { maxWidth: 520 } }}>
        <FormUi.Section label="Text message to Lena">
            <FormUi.Cell id="message" label="Message">
                <TextField
                    context={context}
                    parameters={{ value: { raw: message, type: 'SingleLine.TextArea' } }}
                    onNotifyOutputChanged={outputs => setMessage(outputs.value || null)}
                    onOverrideComponentProps={props => ({
                        ...props,
                        rows: 3,
                        maxLength: MAX_LENGTH,
                        description: `${props.value?.length ?? 0} of ${MAX_LENGTH} characters`,
                    })} />
            </FormUi.Cell>
        </FormUi.Section>
    </Stack>
}
