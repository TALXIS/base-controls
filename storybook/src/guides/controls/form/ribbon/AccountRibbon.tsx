import React from 'react'
import { IFormRibbonRenderProps, useField } from '@talxis/base-controls'
import { Icon, Persona, PersonaSize, PrimaryButton, Stack, Text } from '@fluentui/react'

export const AccountRibbon = (props: IFormRibbonRenderProps) => {
    const name = useField('name')
    const industry = useField('industrycode')

    return <Stack horizontal wrap horizontalAlign='space-between' verticalAlign='center' tokens={{ childrenGap: 12, padding: '4px 0 12px' }}>
        <Persona text={name?.getFormattedValue() || 'Unnamed account'} secondaryText={industry?.getFormattedValue() ?? ''} size={PersonaSize.size48} />
        <Stack horizontal verticalAlign='center' tokens={{ childrenGap: 12 }}>
            {props.unsavedChangesText && <Text><Icon iconName='Edit' /> {props.unsavedChangesText}</Text>}
            <PrimaryButton
                text={props.saveText}
                iconProps={{ iconName: props.saveState === 'saved' ? 'CheckMark' : 'Save' }}
                disabled={props.saveState === 'saving' || !props.unsavedChangesText}
                onClick={props.onSave} />
        </Stack>
    </Stack>
}
