import React from 'react'
import { Icon, PrimaryButton, Stack, Text } from '@fluentui/react'
import { Checklist, DatasetControl, IChecklistFieldMapping, sortChecklistProvider, useDataProviderEvents } from '@talxis/frontend'
import { createChecksProvider } from './checks'

const FIELD_MAPPING: IChecklistFieldMapping = { name: 'name', stackRank: 'stackrank', completed: 'completed' }
//a yes or no column holds '1' or '0'
const YES = '1'

const provider = createChecksProvider()

const SignOff = (props: { isSignedOff: boolean, onSignOff: () => void }) => {
    const checks = useDataProviderEvents(['onNewDataLoaded', 'onRecordColumnValueChanged']).getRecords()
    const left = checks.filter(check => check.getValue('completed') !== YES).length
    if (props.isSignedOff) {
        return <Text><Icon iconName='LockSolid' /> Signed off, so nothing can change</Text>
    }
    return <Stack horizontal verticalAlign='center' tokens={{ childrenGap: 12 }}>
        <PrimaryButton disabled={left > 0} text='Sign off' onClick={props.onSignOff} />
        <Text>{left > 0 ? `${left} to go` : 'All done'}</Text>
    </Stack>
}

const GridExample = () => {
    const [isSignedOff, setIsSignedOff] = React.useState(false)

    //modules load once, so the key builds the list again without them
    return <DatasetControl.Root key={String(isSignedOff)} onLoad={async () => ({ provider: sortChecklistProvider(provider, FIELD_MAPPING) })}>
        <DatasetControl.Header>
            <DatasetControl.Header.Start>
                <SignOff isSignedOff={isSignedOff} onSignOff={() => setIsSignedOff(true)} />
            </DatasetControl.Header.Start>
        </DatasetControl.Header>
        <DatasetControl.Body>
            <Checklist.Root fieldMapping={FIELD_MAPPING} modules={isSignedOff ? [] : undefined} />
        </DatasetControl.Body>
    </DatasetControl.Root>
}
