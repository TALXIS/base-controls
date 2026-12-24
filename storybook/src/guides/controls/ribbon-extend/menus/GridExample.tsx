import React from 'react'
import dayjs from 'dayjs'
import { Calendar, Icon, Stack, SwatchColorPicker, Text } from '@fluentui/react'
import { Card, IRibbonCommand, IRibbonComponents, IUiCommand, Ribbon, usePcfContext } from '@talxis/frontend'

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
    const [due, setDue] = React.useState(dayjs().subtract(3, 'day').toDate())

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
                    showSixWeeksByDefault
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
            onRender: props => <Ribbon.Ui.CommandBar.Commands {...props} commands={props.commands.map(withMenu)} />,
        },
    }

    return <Card.Root>
        <Card.Header>
            <Card.Header.Start>
                <Card.Title>Open the store in Leeds</Card.Title>
            </Card.Header.Start>
        </Card.Header>
        <Ribbon.Root onLoad={() => COMMANDS} components={components} />
        <Card.Body>
            <Stack horizontal verticalAlign='center' tokens={{ childrenGap: 12 }}>
                <Icon iconName='TagSolid' title={colour.label} styles={{ root: { color: colour.color, fontSize: 24 } }} />
                <Text>Due {formatting.formatDateLong(due)}</Text>
            </Stack>
        </Card.Body>
    </Card.Root>
}
