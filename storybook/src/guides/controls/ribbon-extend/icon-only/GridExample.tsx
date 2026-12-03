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

const GridExample = () => {
    const [applied, setApplied] = React.useState('nothing')

    const loadCommands = async (): Promise<IRibbonCommand[]> => {
        await new Promise(resolve => setTimeout(resolve, 1500))
        return ['Bold', 'Italic', 'Underline'].map(name => ({ id: name, label: name, icon: { name }, onExecute: () => setApplied(name) }))
    }

    return <div>
        <Ribbon onLoad={loadCommands} components={components} />
        <Text>Applied: {applied}</Text>
    </div>
}
