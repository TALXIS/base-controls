import React from 'react'
import { FormUiTabComponents, IFormUiTabsRenderProps } from '@talxis/base-controls'
import { DefaultButton, PrimaryButton, Stack, Text } from '@fluentui/react'

export const StepTabs = (props: IFormUiTabsRenderProps) => {
    const index = props.tabs.findIndex(tab => tab.id === props.selectedTabId)
    const goTo = (step: number) => props.onSelect(props.tabs[step].id)

    return <>
        {FormUiTabComponents.onRender({ ...props, tabs: props.tabs.map((tab, i) => ({ ...tab, label: `${i + 1}. ${tab.label}` })) })}
        <Stack horizontal verticalAlign='center' tokens={{ childrenGap: 8, padding: '12px 0 0' }}>
            <Text styles={{ root: { flexGrow: 1 } }}>Step {index + 1} of {props.tabs.length}</Text>
            <DefaultButton text='Back' disabled={index === 0} onClick={() => goTo(index - 1)} />
            <PrimaryButton text='Next' disabled={index === props.tabs.length - 1} onClick={() => goTo(index + 1)} />
        </Stack>
    </>
}
