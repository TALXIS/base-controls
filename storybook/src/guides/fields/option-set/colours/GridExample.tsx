import React from 'react'
import { Form, OptionSet, usePcfContext } from '@talxis/frontend'
import { DEALS, STAGES } from './deals'

const GridExample = () => {
    const context = usePcfContext()
    const [stages, setStages] = React.useState<Record<string, number | null>>(Object.fromEntries(DEALS.map(deal => [deal.id, deal.stage])))
    return <Form.Ui.Section label='Deals this month' cellLabelPosition='Top'>
        {DEALS.map(deal => <Form.Ui.Cell key={deal.id} id={deal.id} label={deal.name}>
            <OptionSet
                context={context}
                parameters={{
                    value: { raw: stages[deal.id], attributes: { Options: STAGES } },
                    EnableOptionSetColors: { raw: true },
                }}
                onNotifyOutputChanged={outputs => setStages(current => ({ ...current, [deal.id]: outputs.value ?? null }))} />
        </Form.Ui.Cell>)}
    </Form.Ui.Section>
}
