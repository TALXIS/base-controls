import { IFormRibbonRenderProps, useField } from '@talxis/base-controls'
import { Icon, Persona, PersonaSize, PrimaryButton, Stack, Text } from '@fluentui/react'

//Save stays off until there is a change
export const AccountRibbon = (props: IFormRibbonRenderProps) => {
    const name = useField('name')
    const industry = useField('industrycode')
    const isSaving = props.saveState === 'saving'

    return <Stack horizontal horizontalAlign='space-between' verticalAlign='center' tokens={{ childrenGap: 12, padding: '4px 0 8px' }}>
        <Persona text={name?.getFormattedValue() || 'Unnamed account'} secondaryText={industry?.getFormattedValue() ?? ''} size={PersonaSize.size56} />
        <Stack horizontal verticalAlign='center' tokens={{ childrenGap: 12 }}>
            {props.unsavedChangesText && <Text><Icon iconName='Edit' /> {props.unsavedChangesText}</Text>}
            <PrimaryButton
                text={props.saveText}
                iconProps={{ iconName: props.saveState === 'saved' ? 'CheckMark' : 'Save' }}
                disabled={isSaving || !props.unsavedChangesText}
                onClick={props.onSave} />
        </Stack>
    </Stack>
}
