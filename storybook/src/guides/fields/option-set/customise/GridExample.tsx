import React from 'react'
import { Icon, Stack } from '@fluentui/react'
import { FormUi, OptionSet, usePcfContext } from '@talxis/base-controls'
import { PRIORITIES, PRIORITY_ICONS } from './priorities'

const GridExample = () => {
    const context = usePcfContext()
    const [priority, setPriority] = React.useState<number | null>(4)
    const icon = priority ? PRIORITY_ICONS[priority] : undefined
    return <Stack styles={{ root: { maxWidth: 420 } }}>
        <FormUi.Section label='Ticket #5531: printer offline'>
            <FormUi.Cell label='Priority'>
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
            </FormUi.Cell>
        </FormUi.Section>
    </Stack>
}
