import React from 'react'
import { ActionButton, Stack, useTheme } from '@fluentui/react'
import { Form, MultiSelectOptionSet, usePcfContext } from '@talxis/base-controls'
import { DAYS, WEEKDAYS, WEEKEND } from './days'

const GridExample = () => {
    const context = usePcfContext()
    const theme = useTheme()
    const [days, setDays] = React.useState<number[] | null>([6, 7])
    return <Stack styles={{ root: { maxWidth: 420 } }}>
        <Form.Ui.Section label='Pop-up store'>
            <Form.Ui.Cell label='Open on'>
                <MultiSelectOptionSet
                    context={context}
                    parameters={{ value: { raw: days, attributes: { Options: DAYS } } }}
                    onNotifyOutputChanged={outputs => setDays(outputs.value ?? null)}
                    onOverrideComponentProps={props => ({
                        ...props,
                        onRenderLowerContent: () => <Stack horizontal styles={{ root: { borderTop: `1px solid ${theme.semanticColors.bodyDivider}` } }}>
                            <ActionButton iconProps={{ iconName: 'CalendarWorkWeek' }} text='Weekdays' onClick={() => setDays(WEEKDAYS)} />
                            <ActionButton iconProps={{ iconName: 'CalendarWeek' }} text='Weekend' onClick={() => setDays(WEEKEND)} />
                        </Stack>,
                    })} />
            </Form.Ui.Cell>
        </Form.Ui.Section>
    </Stack>
}
