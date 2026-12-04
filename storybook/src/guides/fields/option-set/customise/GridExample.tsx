import React from 'react'
import { Icon, Label, Stack, Text, useTheme } from '@fluentui/react'
import { OptionSet, usePcfContext } from '@talxis/base-controls'
import { PRIORITIES, PRIORITY_ICONS } from './priorities'

const GridExample = () => {
    const context = usePcfContext()
    const theme = useTheme()
    const [priority, setPriority] = React.useState<number | null>(4)
    const icon = priority ? PRIORITY_ICONS[priority] : undefined
    return <Stack tokens={{ childrenGap: 12 }} styles={{ root: {
        maxWidth: 380, margin: 4, padding: 20, borderRadius: 8, boxShadow: theme.effects.elevation8, background: theme.semanticColors.bodyBackground,
    } }}>
        <Text variant='xLarge'>Ticket #5531: Printer offline</Text>
        <Stack>
            <Label>Priority</Label>
            <OptionSet
                context={context}
                parameters={{ value: { raw: priority, attributes: { Options: PRIORITIES } } }}
                onNotifyOutputChanged={outputs => setPriority(outputs.value ?? null)}
                onOverrideComponentProps={props => ({
                    ...props,
                    prefixItems: icon && [{ key: 'priority', iconProps: { iconName: icon.iconName, styles: { root: { color: icon.color } } } }],
                    onRenderOption: (option, defaultRender) => option ? <Stack horizontal verticalAlign='center' tokens={{ childrenGap: 8 }}>
                        <Icon iconName={PRIORITY_ICONS[option.key].iconName} styles={{ root: { color: PRIORITY_ICONS[option.key].color } }} />
                        {defaultRender?.(option)}
                    </Stack> : null,
                })} />
        </Stack>
    </Stack>
}
