import React from 'react'
import { ActionButton, Icon, Label, Stack, Text, useTheme } from '@fluentui/react'
import { MultiSelectOptionSet, usePcfContext } from '@talxis/base-controls'
import { DAYS, WEEKDAYS, WEEKEND } from './days'

const GridExample = () => {
    const context = usePcfContext()
    const theme = useTheme()
    const [days, setDays] = React.useState<number[] | null>([6, 7])
    return <Stack tokens={{ childrenGap: 12 }} styles={{ root: {
        maxWidth: 400, margin: 4, padding: 20, borderRadius: 8, boxShadow: theme.effects.elevation8, background: theme.semanticColors.bodyBackground,
    } }}>
        <Stack horizontal verticalAlign='center' tokens={{ childrenGap: 8 }}>
            <Icon iconName='Clock' styles={{ root: { fontSize: 20, color: theme.palette.themePrimary } }} />
            <Text variant='xLarge'>Pop-up store hours</Text>
        </Stack>
        <Stack>
            <Label>Open on</Label>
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
        </Stack>
    </Stack>
}
