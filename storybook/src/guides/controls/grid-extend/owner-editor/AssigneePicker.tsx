import React from 'react'
import { Dropdown, IDropdown, IDropdownOption, Persona, PersonaSize } from '@fluentui/react'
import { useDataProvider, useGridCell, useGridField, useGridModule, useTheme } from '@talxis/frontend'
import { TEAM } from './tickets'

export const AssigneePicker = () => {
    const theme = useTheme()
    const cell = useGridCell()
    const field = useGridField()
    const editing = useGridModule('editing')
    const tickets = useDataProvider().getRecords()
    const dropdownRef = React.useRef<IDropdown>(null)

    React.useEffect(() => dropdownRef.current?.focus(true), [])

    const getLoad = (person: string) => {
        const count = tickets.filter(ticket => ticket.getValue('assignee') === person).length
        return count === 1 ? '1 ticket' : `${count} tickets`
    }

    const onChange = (_event: unknown, option?: IDropdownOption) => {
        field?.setValue(option?.text)
        editing.finish(cell)
    }

    const onRenderOption = (option?: IDropdownOption) => <Persona
        text={option?.text}
        secondaryText={getLoad(option!.text)}
        size={PersonaSize.size40}
        styles={{ secondaryText: { color: theme.semanticColors.bodyText } }}
    />

    return <Dropdown
        componentRef={dropdownRef}
        options={TEAM.map(person => ({ key: person, text: person }))}
        selectedKey={field?.getValue() ?? null}
        placeholder='Pick someone'
        dropdownWidth={220}
        onRenderOption={onRenderOption}
        onChange={onChange}
        styles={{ root: { flexGrow: 1, alignSelf: 'center' }, title: { border: 'none' }, dropdownItem: { height: 52 }, dropdownItemSelected: { height: 52 } }}
    />
}
