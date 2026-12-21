import React from 'react'
import { Stack } from '@fluentui/react'
import { Form, MultiSelectOptionSet, usePcfContext } from '@talxis/base-controls'
import { LANGUAGES } from './languages'

const GridExample = () => {
    const context = usePcfContext()
    const [languages, setLanguages] = React.useState<number[] | null>([1, 2])
    return <Stack styles={{ root: { maxWidth: 420 } }}>
        <Form.Ui.Section label='Sofia Rossi, support agent'>
            <Form.Ui.Cell label='Languages'>
                <MultiSelectOptionSet
                    context={context}
                    parameters={{ value: { raw: languages, attributes: { Options: LANGUAGES } } }}
                    onNotifyOutputChanged={outputs => setLanguages(outputs.value ?? null)} />
            </Form.Ui.Cell>
        </Form.Ui.Section>
    </Stack>
}
