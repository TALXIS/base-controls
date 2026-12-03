import { FormRibbonComponents, IFormRibbonRenderProps, useField } from '@talxis/base-controls'
import { Persona, PersonaSize, Stack } from '@fluentui/react'

//the account's name and industry beside the form's own Save
export const AccountRibbon = (props: IFormRibbonRenderProps) => {
    const name = useField('name')
    const industry = useField('industrycode')

    return <Stack horizontal verticalAlign='center' tokens={{ childrenGap: 12, padding: '4px 0 8px' }}>
        <Persona text={name?.getFormattedValue() || 'Unnamed account'} secondaryText={industry?.getFormattedValue() ?? ''} size={PersonaSize.size56} />
        <Stack.Item grow>
            {FormRibbonComponents.onRender(props)}
        </Stack.Item>
    </Stack>
}
