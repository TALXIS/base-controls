import React from 'react'
import { Icon, Stack, useTheme } from '@fluentui/react'
import { Form, OptionSet, TextField, usePcfContext } from '@talxis/frontend'
import { PRIORITIES, PRIORITY_DETAILS } from './priorities'

const GridExample = () => {
    const context = usePcfContext()
    const { semanticColors } = useTheme()
    const readOnlyContext = { ...context, mode: { ...context.mode, isControlDisabled: true } }
    const [subject, setSubject] = React.useState<string | null>('Printer on the second floor is offline')
    const [priority, setPriority] = React.useState<number | null>(4)
    const details = priority ? PRIORITY_DETAILS[priority] : undefined
    return <Form.Ui.Section label='Ticket 5531' cellLabelPosition='Top'>
        <Form.Ui.Cell id='subject' label='Subject'>
            <TextField
                context={context}
                parameters={{ value: { raw: subject } }}
                onNotifyOutputChanged={outputs => setSubject(outputs.value || null)} />
        </Form.Ui.Cell>
        <Form.Ui.Cell id='priority' label='Priority'>
            <OptionSet
                context={context}
                parameters={{ value: { raw: priority, attributes: { Options: PRIORITIES } } }}
                onNotifyOutputChanged={outputs => setPriority(outputs.value ?? null)}
                onOverrideComponentProps={props => ({
                    ...props,
                    prefixItems: details && [{ key: 'priority', iconProps: { iconName: details.iconName, styles: { root: { color: semanticColors[details.color] } } } }],
                    onRenderOption: (option, defaultRender) => option ? <Stack horizontal verticalAlign='center' tokens={{ childrenGap: 8 }}>
                        <Icon iconName={PRIORITY_DETAILS[option.key].iconName} styles={{ root: { color: semanticColors[PRIORITY_DETAILS[option.key].color] } }} />
                        {defaultRender?.(option)}
                    </Stack> : null,
                })} />
        </Form.Ui.Cell>
        <Form.Ui.Cell id='answer-within' label='Answer within'>
            <TextField context={readOnlyContext} parameters={{ value: { raw: details?.answerWithin ?? null } }} />
        </Form.Ui.Cell>
    </Form.Ui.Section>
}
