import React from 'react'
import { Checkbox, Stack } from '@fluentui/react'
import { IRibbonCommand, Ribbon } from '@talxis/base-controls'

const COMMANDS: IRibbonCommand[] = [
    { id: 'new', label: 'New invoice', icon: { name: 'Add' }, onExecute: () => undefined },
    { id: 'export', label: 'Export', icon: { name: 'Download' }, onExecute: () => undefined },
]

const GridExample = () => {
    const [isServerUp, setIsServerUp] = React.useState(false)

    //stands in for asking your server which commands the user may run
    const loadCommands = async (): Promise<IRibbonCommand[]> => {
        await new Promise(resolve => setTimeout(resolve, 600))
        if (!isServerUp) {
            throw new Error('The commands could not be loaded: the server did not answer.')
        }
        return COMMANDS
    }

    return <Stack tokens={{ childrenGap: 12 }}>
        <Checkbox label='The server answers' checked={isServerUp} onChange={(_, checked) => setIsServerUp(!!checked)} />
        <Ribbon onLoad={loadCommands} />
    </Stack>
}
