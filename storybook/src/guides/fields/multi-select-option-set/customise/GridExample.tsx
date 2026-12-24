import React from 'react'
import { ActionButton, Stack, useTheme } from '@fluentui/react'
import { Decimal, Form, MultiSelectOptionSet, usePcfContext } from '@talxis/frontend'
import { DAYS, WEEKDAYS, WEEKEND } from './days'

const HOURS_A_DAY = 8

const GridExample = () => {
    const context = usePcfContext()
    const readOnlyContext = { ...context, mode: { ...context.mode, isControlDisabled: true } }
    const theme = useTheme()
    const [days, setDays] = React.useState<number[] | null>(WEEKEND)
    return <Form.Ui.Section label='Pop-up store' cellLabelPosition='Top' layout={{ lg: 3 }}>
        <Form.Ui.Cell id='days' label='Open on' colspan={2}>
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
        <Form.Ui.Cell id='hours' label='Hours to staff a week'>
            <Decimal context={readOnlyContext} parameters={{ value: { raw: (days?.length ?? 0) * HOURS_A_DAY, type: 'Whole.None' } }} />
        </Form.Ui.Cell>
    </Form.Ui.Section>
}
