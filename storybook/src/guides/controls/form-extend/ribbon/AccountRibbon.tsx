import React from 'react'
import { FormRibbonComponents, IFormRibbonRenderProps, useField } from '@talxis/base-controls'
import { Persona, PersonaSize, Stack } from '@fluentui/react'

export const AccountRibbon = (props: IFormRibbonRenderProps) => {
    const name = useField('name')
    const industry = useField('industrycode')

    return <Stack horizontal wrap horizontalAlign='space-between' verticalAlign='center' tokens={{ childrenGap: 12, padding: '0 0 12px' }}>
        <Persona text={name?.getFormattedValue() || 'Unnamed account'} secondaryText={industry?.getFormattedValue() ?? ''} size={PersonaSize.size48} />
        {FormRibbonComponents.onRender(props)}
    </Stack>
}
