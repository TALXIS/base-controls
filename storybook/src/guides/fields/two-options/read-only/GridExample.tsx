import React from 'react'
import { Stack } from '@fluentui/react'
import { FormUi, TwoOptions, usePcfContext } from '@talxis/base-controls'

const GridExample = () => {
    const context = usePcfContext()
    const readOnlyContext = { ...context, mode: { ...context.mode, isControlDisabled: true } }
    return <Stack styles={{ root: { maxWidth: 420 } }}>
        <FormUi.Section label='Omar Haddad, customer since 2019'>
            <FormUi.Cell label='Identity checked by the bank'>
                <TwoOptions
                    context={readOnlyContext}
                    parameters={{
                        value: { raw: true, attributes: { Options: [{ Value: 0, Label: 'Not verified', Color: '' }, { Value: 1, Label: 'Verified', Color: '' }] } },
                    }} />
            </FormUi.Cell>
        </FormUi.Section>
    </Stack>
}
