import React from 'react'
import { Text } from '@fluentui/react'
import { IRibbonCommand, IRibbonComponents, Ribbon } from '@talxis/base-controls'

//the slot draws the default with one prop changed
const components: IRibbonComponents = {
    commandBar: {
        onRender: props => <Ribbon.Ui.CommandBar.Commands {...props} commands={props.commands.map(command => ({ ...command, iconOnly: true, title: command.title ?? command.text }))} />,
    },
}

const MAIL_COMMANDS = ['Reply', 'Forward', 'Flag', 'Archive', 'Delete']

const GridExample = () => {
    const [lastRun, setLastRun] = React.useState('Nothing yet')

    const loadCommands = (): IRibbonCommand[] => {
        return MAIL_COMMANDS.map(name => ({ id: name, label: name, icon: { name }, onExecute: () => setLastRun(name) }))
    }

    return <div>
        <Ribbon.Root onLoad={loadCommands} components={components} />
        <Text>Message from Contoso, last command: {lastRun}</Text>
    </div>
}
