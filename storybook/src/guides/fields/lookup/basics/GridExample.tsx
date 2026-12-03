import React from 'react'
import { Lookup, usePcfContext } from '@talxis/base-controls'

const ACCOUNTS = [
    { entityType: 'account', id: 'a1', name: 'Contoso Ltd' },
    { entityType: 'account', id: 'a2', name: 'Fabrikam Inc' },
]

const GridExample = () => {
    const context = usePcfContext()
    const [value, setValue] = React.useState<{ entityType: string, id: string, name?: string }[]>([])
    return <div style={{ maxWidth: 360 }}>
        <Lookup
            context={context}
            parameters={{ value: { raw: value, attributes: { Targets: ['account'] }, getAllViews: async () => [] } }}
            onSearch={async (_entityNames, query) => ACCOUNTS.filter(account => account.name.toLowerCase().includes(query.toLowerCase()))}
            onNotifyOutputChanged={outputs => setValue(outputs.value ?? [])} />
        <p>Value: {JSON.stringify(value)}</p>
    </div>
}
