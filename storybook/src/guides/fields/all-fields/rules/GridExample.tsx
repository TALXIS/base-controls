import React from 'react'
import { DefaultButton, PrimaryButton, Stack, Text } from '@fluentui/react'
import { ContractCard } from './ContractCard'
import { CONTRACT, DRAFT, getErrors, IContract, SIGNED } from './contract'

const GridExample = () => {
    const [contract, setContract] = React.useState<IContract>(CONTRACT)
    const change = (changes: Partial<IContract>) => setContract(current => ({ ...current, ...changes }))
    const errors = getErrors(contract)
    const errorCount = Object.values(errors).filter(Boolean).length
    const isSigned = contract.status === SIGNED
    return <Stack tokens={{ childrenGap: 12 }}>
        <Stack horizontal verticalAlign='center' tokens={{ childrenGap: 12 }}>
            {isSigned
                ? <DefaultButton text='Reopen' iconProps={{ iconName: 'Unlock' }} onClick={() => change({ status: DRAFT })} />
                : <PrimaryButton text='Sign' iconProps={{ iconName: 'PenWorkspace' }} disabled={errorCount > 0} onClick={() => change({ status: SIGNED })} />}
            <Text>{isSigned ? 'Signed, so nothing can change.' : errorCount ? `Left to fix: ${errorCount}` : 'Ready to sign.'}</Text>
        </Stack>
        <ContractCard contract={contract} errors={errors} isReadOnly={isSigned} onChange={change} />
    </Stack>
}
