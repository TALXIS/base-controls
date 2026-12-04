import React from 'react'
import { ActionButton, Stack, useTheme } from '@fluentui/react'
import { FormUi, MultiSelectOptionSet, usePcfContext } from '@talxis/base-controls'
import { DAYS, WEEKDAYS, WEEKEND } from './days'

const GridExample = () => {
    const context = usePcfContext()
    const theme = useTheme()
    const [days, setDays] = React.useState<number[] | null>([6, 7])
    return <Stack styles={{ root: { maxWidth: 420 } }}>
        <FormUi.Section label='Pop-up store'>
            <FormUi.Cell label='Open on'>
                <MultiSelectOptionSet
                    context={context}
                    parameters={{ value: { raw: days, attributes: { Options: DAYS } } }}
                    onNotifyOutputChanged={outputs => setDays(outputs.value ?? null)}
                    onOverrideComponentProps={props => ({
                        ...props,
                        onRenderLowerContent: () => <Stack horizontal styles={{ root: { borderTop: `1px solid ${theme.semanticColors.bodyDivider}` } }}>
                            <ActionButton iconProps={{ iconName: 'CalendarWorkWeek' }} text='Weekdays' onClick={() => setDays(WEEKDAYS)} />
                            <ActionButton iconProps={{ iconName: 'CalendarWeek' }} text='Weekend' onClick={() => setDays(WEEKEND)} />
                            <ActionButton iconProps={{ iconName: 'Clear' }} text='None' onClick={() => setDays(null)} />
                        </Stack>,
                    })} />
            </FormUi.Cell>
        </FormUi.Section>
    </Stack>
}
