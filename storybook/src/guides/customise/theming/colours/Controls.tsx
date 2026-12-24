import React from 'react'
import { Field } from '@talxis/frontend'
import { ChoiceGroup, DefaultButton, MessageBar, MessageBarType, mergeStyleSets, PrimaryButton, Slider, Stack, TextField, Toggle } from '@fluentui/react'

const styles = mergeStyleSets({
    root: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 24 },
})

const PRIORITIES = [{ key: 'low', text: 'Low' }, { key: 'high', text: 'High' }]

export const Controls = () => <div className={styles.root}>
    <Stack tokens={{ childrenGap: 12 }}>
        <Stack horizontal tokens={{ childrenGap: 8 }}>
            <PrimaryButton text='Send offer' iconProps={{ iconName: 'Send' }} />
            <DefaultButton text='Save draft' />
        </Stack>
        <MessageBar messageBarType={MessageBarType.success}>The offer reads well.</MessageBar>
        <Stack horizontal tokens={{ childrenGap: 8 }}>
            <Field.OptionSet label='New' color='#0f6cbd' />
            <Field.OptionSet label='Won' color='#107c10' />
            <Field.OptionSet label='At risk' color='#d13438' />
        </Stack>
    </Stack>
    <Stack tokens={{ childrenGap: 12 }}>
        <TextField label='Customer' defaultValue='Tailspin Toys' />
        <Slider label='Discount' min={0} max={50} defaultValue={15} valueFormat={value => `${value}%`} />
    </Stack>
    <Stack tokens={{ childrenGap: 12 }}>
        <Toggle label='Follow up by phone' defaultChecked onText='Yes' offText='No' styles={{ root: { marginBottom: 0 } }} />
        <ChoiceGroup label='Priority' defaultSelectedKey='high' options={PRIORITIES} />
        <Field.Progress percent={62} text='62%' />
    </Stack>
</div>
