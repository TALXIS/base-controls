import React from 'react'
import { ChoiceGroup, Stack } from '@fluentui/react'
import { PcfContextProvider } from '@talxis/frontend'
import { ContractCard } from './ContractCard'
import { CONTRACT, IContract } from './contract'

const READERS = [
    { key: 'en-US', text: 'Emma in Boston', lcid: 1033 },
    { key: 'de-DE', text: 'Jonas in Berlin', lcid: 1031 },
    { key: 'cs-CZ', text: 'Jana in Prague', lcid: 1029 },
]

const GridExample = () => {
    const [contract, setContract] = React.useState<IContract>(CONTRACT)
    const [reader, setReader] = React.useState(READERS[0])
    return <Stack tokens={{ childrenGap: 12 }}>
        <ChoiceGroup
            label='Who opens the contract'
            options={READERS.map(({ key, text }) => ({ key, text }))}
            selectedKey={reader.key}
            onChange={(event, option) => setReader(READERS.find(({ key }) => key === option?.key) ?? READERS[0])}
            styles={{ flexContainer: { display: 'flex', flexWrap: 'wrap', gap: 16 } }} />
        {/* keyed: a field keeps the format it was first drawn in */}
        <PcfContextProvider key={reader.key} userSettings={{ lcid: reader.lcid, formatInfoCultureName: reader.key }}>
            <ContractCard contract={contract} onChange={changes => setContract(current => ({ ...current, ...changes }))} />
        </PcfContextProvider>
    </Stack>
}
