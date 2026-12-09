import React from 'react'
import { Form, useField } from '@talxis/base-controls'
import { Persona, PersonaSize, Stack } from '@fluentui/react'

export const AccountRibbon = (props: React.ComponentProps<typeof Form.Ui.Ribbon.CommandBar>) => {
    const name = useField('name')
    const industry = useField('industrycode')

    return <Stack tokens={{ childrenGap: 8, padding: '0 0 8px' }}>
        <Persona text={name?.getFormattedValue() || 'Unnamed account'} secondaryText={industry?.getFormattedValue() ?? ''} size={PersonaSize.size48} />
        <Form.Ui.Ribbon.CommandBar {...props} />
    </Stack>
}
