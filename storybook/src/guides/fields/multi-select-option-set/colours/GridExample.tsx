import React from 'react'
import { Stack } from '@fluentui/react'
import { Form, MultiSelectOptionSet, usePcfContext } from '@talxis/base-controls'
import { DIETARY_TAGS } from './tags'

const GridExample = () => {
    const context = usePcfContext()
    const [tags, setTags] = React.useState<number[] | null>([1, 3, 4])
    return <Stack styles={{ root: { maxWidth: 420 } }}>
        <Form.Ui.Section label='Mango chickpea curry'>
            <Form.Ui.Cell label='Tags'>
                <MultiSelectOptionSet
                    context={context}
                    parameters={{
                        value: { raw: tags, attributes: { Options: DIETARY_TAGS } },
                        EnableOptionSetColors: { raw: true },
                    }}
                    onNotifyOutputChanged={outputs => setTags(outputs.value ?? null)} />
            </Form.Ui.Cell>
        </Form.Ui.Section>
    </Stack>
}
