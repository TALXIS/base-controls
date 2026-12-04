import React from 'react'
import { Icon, Label, Stack, Text, Toggle, useTheme } from '@fluentui/react'
import { Lookup, usePcfContext } from '@talxis/base-controls'
import { describeTables, IRecordReference, MANAGERS, searchManagers } from './people'

const GridExample = () => {
    const context = usePcfContext()
    const theme = useTheme()
    describeTables()
    const [approver, setApprover] = React.useState<IRecordReference[]>([MANAGERS[0]])
    const [isApproved, setIsApproved] = React.useState(true)
    const lockedContext = { ...context, mode: { ...context.mode, isControlDisabled: isApproved } }
    return <Stack tokens={{ childrenGap: 12 }} styles={{ root: {
        maxWidth: 400, margin: 4, padding: 20, borderRadius: 8, boxShadow: theme.effects.elevation8, background: theme.semanticColors.bodyBackground,
    } }}>
        <Stack horizontal horizontalAlign='space-between' verticalAlign='center'>
            <Text variant='xLarge'>Expense claim EX-412</Text>
            {isApproved && <Icon iconName='Lock' styles={{ root: { fontSize: 18, color: theme.palette.neutralSecondary } }} />}
        </Stack>
        <Stack>
            <Label>Approved by</Label>
            <Lookup
                context={lockedContext}
                parameters={{
                    value: { raw: approver, attributes: { Targets: ['contact'], DisplayName: 'managers' }, getAllViews: async () => [] },
                    IsInlineNewEnabled: { raw: false },
                    EnableNavigation: { raw: false },
                }}
                onSearch={searchManagers}
                onNotifyOutputChanged={outputs => setApprover(outputs.value ?? [])} />
        </Stack>
        <Toggle label='Approved' inlineLabel onText='Locked' offText='Open for changes' checked={isApproved} onChange={(event, checked) => setIsApproved(!!checked)} />
    </Stack>
}
