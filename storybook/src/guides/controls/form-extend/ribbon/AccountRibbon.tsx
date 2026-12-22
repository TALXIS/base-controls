import React from 'react'
import { Field, Form, getSelectedOptions, getTintColors, useField, useTheme } from '@talxis/frontend'
import { Icon, mergeStyles, Stack, Text } from '@fluentui/react'

const ICON_CLASS = mergeStyles({ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 48, height: 48, borderRadius: 8, fontSize: 24 })

export const AccountRibbon = (props: React.ComponentProps<typeof Form.Ui.Ribbon.CommandBar>) => {
    const theme = useTheme()
    //each follows its field as the user edits it
    const name = useField('name')
    const industry = useField('industrycode')
    const [option] = industry ? getSelectedOptions(industry.getValue(), industry.getColumn()) : []
    const tint = getTintColors(option?.color ?? theme.palette.themePrimary, theme, 'strong')

    return <Stack tokens={{ childrenGap: 8, padding: '0 0 8px' }}>
        <Stack horizontal verticalAlign='center' tokens={{ childrenGap: 12 }}>
            <Icon iconName='CityNext' className={ICON_CLASS} style={{ background: tint.background, color: tint.text }} />
            <div>
                <Text block variant='large' style={{ fontWeight: 600 }}>{name?.getFormattedValue() || 'Unnamed account'}</Text>
                {option && <Field.OptionSet label={option.label} color={option.color} />}
            </div>
        </Stack>
        <Form.Ui.Ribbon.CommandBar {...props} />
    </Stack>
}
