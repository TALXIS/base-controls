import React from 'react'
import { Text } from '@fluentui/react'
import { IRibbonCommand, IRibbonComponents, Ribbon, RibbonUiCommandBarComponents, RibbonUiShimmerComponents } from '@talxis/base-controls'

//each slot draws the default with one prop changed
const components: IRibbonComponents = {
    commandBar: {
        onRender: props => RibbonUiCommandBarComponents.onRender({ ...props, commands: props.commands.map(command => ({ ...command, iconOnly: true, title: command.title ?? command.text })) }),
    },
    shimmer: {
        onRender: props => RibbonUiShimmerComponents.onRender({ ...props, width: 120 }),
    },
}

const MAIL_COMMANDS = ['Reply', 'Forward', 'Flag', 'Archive', 'Delete']

const GridExample = () => {
    const [lastRun, setLastRun] = React.useState('Nothing yet')

    const loadCommands = async (): Promise<IRibbonCommand[]> => {
        await new Promise(resolve => setTimeout(resolve, 1500))
        return MAIL_COMMANDS.map(name => ({ id: name, label: name, icon: { name }, onExecute: () => setLastRun(name) }))
    }

    return <div>
        <Ribbon onLoad={loadCommands} components={components} />
        <Text>Message from Contoso, last command: {lastRun}</Text>
    </div>
}
