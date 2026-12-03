import React from 'react'
import { Decimal, usePcfContext } from '@talxis/base-controls'

const GridExample = () => {
    const context = usePcfContext()
    const [value, setValue] = React.useState<number | null>(1250.5)
    return <div style={{ maxWidth: 320 }}>
        <Decimal
            context={context}
            parameters={{ value: { raw: value, type: 'Decimal', attributes: { Precision: 2 } } }}
            onNotifyOutputChanged={outputs => setValue(outputs.value ?? null)} />
        <p>Value: {value ?? 'empty'}</p>
    </div>
}
