import React from 'react'
import { Label, Stack, Text } from '@fluentui/react'
import { Lookup, usePcfContext } from '@talxis/base-controls'
import { describeTables, IRecordReference, searchRecords } from './records'

const GridExample = () => {
    const context = usePcfContext()
    describeTables()
    const [manager, setManager] = React.useState<IRecordReference[]>([{ entityType: 'contact', id: 'c-2003', name: 'Mia Chen' }])
    return <Stack tokens={{ childrenGap: 8 }} styles={{ root: { maxWidth: 360 } }}>
        <Label>Account manager</Label>
        <Lookup
            context={context}
            parameters={{
                value: { raw: manager, attributes: { Targets: ['contact'], DisplayName: 'Account manager' }, getAllViews: async () => [] },
                IsInlineNewEnabled: { raw: false },
                EnableNavigation: { raw: false },
            }}
            onSearch={searchRecords}
            onNotifyOutputChanged={outputs => setManager(outputs.value ?? [])}
            onOverrideComponentProps={props => ({
                ...props,
                inputProps: { ...props.inputProps, placeholder: 'Search contacts by name' },
                selectedItems: props.selectedItems?.map(item => ({ ...item, iconProps: { iconName: 'Contact' } })),
                pickerSuggestionsProps: { ...props.pickerSuggestionsProps, noResultsFoundText: 'No contact has that name.' },
            })} />
        <Text>Reported value: {manager.length ? manager[0].name : 'empty'}</Text>
    </Stack>
}
