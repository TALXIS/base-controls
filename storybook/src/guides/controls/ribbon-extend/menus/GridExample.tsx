import React from 'react'
import { Calendar, Icon, Stack, SwatchColorPicker, Text } from '@fluentui/react'
import { IRibbonCommand, IRibbonComponents, IUiCommand, Ribbon, RibbonUiCommandBarComponents, usePcfContext } from '@talxis/base-controls'

const COLOURS = [
    { id: 'red', label: 'Red', color: '#d13438' },
    { id: 'orange', label: 'Orange', color: '#ca5010' },
    { id: 'green', label: 'Green', color: '#107c10' },
    { id: 'blue', label: 'Blue', color: '#0078d4' },
]

const COMMANDS: IRibbonCommand[] = [
    { id: 'colour', label: 'Colour', icon: { name: 'Color' }, commands: [] },
    { id: 'due', label: 'Due date', icon: { name: 'Calendar' }, commands: [] },
]

const GridExample = () => {
    const { formatting } = usePcfContext()
    const [colour, setColour] = React.useState(COLOURS[3])
    const [due, setDue] = React.useState(new Date(2026, 11, 18))

    const withMenu = (command: IUiCommand): IUiCommand => {
        switch (command.key) {
            case 'colour':
                return { ...command, onRenderMenu: menu => <SwatchColorPicker
                    columnCount={4}
                    cellShape='circle'
                    colorCells={COLOURS}
                    selectedId={colour.id}
                    onChange={(_, id) => {
                        setColour(COLOURS.find(option => option.id === id) ?? colour)
                        menu.onDismiss()
                    }} /> }
            case 'due':
                return { ...command, onRenderMenu: menu => <Calendar
                    value={due}
                    showGoToToday={false}
                    isMonthPickerVisible={false}
                    onSelectDate={date => {
                        setDue(date)
                        menu.onDismiss()
                    }} /> }
            default:
                return command
        }
    }

    const components: IRibbonComponents = {
        commandBar: {
            onRender: props => RibbonUiCommandBarComponents.onRender({ ...props, commands: props.commands.map(withMenu) }),
        },
    }

    return <Stack tokens={{ childrenGap: 8 }}>
        <Ribbon onLoad={() => COMMANDS} components={components} />
        <Stack horizontal verticalAlign='center' tokens={{ childrenGap: 12, padding: '0 12px' }}>
            <Icon iconName='TaskSolid' styles={{ root: { color: colour.color, fontSize: 24 } }} />
            <Stack>
                <Text variant='mediumPlus'>Open the store in Leeds</Text>
                <Text variant='small'>{colour.label} · due {formatting.formatDateLong(due)}</Text>
            </Stack>
        </Stack>
    </Stack>
}
