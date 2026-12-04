import React from 'react'
import { Stack } from '@fluentui/react'
import { FormUi, MultiSelectOptionSet, usePcfContext } from '@talxis/base-controls'
import { LANGUAGES } from './languages'

const GridExample = () => {
    const context = usePcfContext()
    const [languages, setLanguages] = React.useState<number[] | null>([1, 2])
    return <Stack styles={{ root: { maxWidth: 420 } }}>
        <FormUi.Section label='Sofia Rossi, support agent'>
            <FormUi.Cell label='Languages'>
                <MultiSelectOptionSet
                    context={context}
                    parameters={{ value: { raw: languages, attributes: { Options: LANGUAGES } } }}
                    onNotifyOutputChanged={outputs => setLanguages(outputs.value ?? null)} />
            </FormUi.Cell>
        </FormUi.Section>
    </Stack>
}
