import React from 'react'
import { Stack } from '@fluentui/react'
import { Form, OptionSet, usePcfContext } from '@talxis/base-controls'
import { DEALS, STAGES } from './deals'

const GridExample = () => {
    const context = usePcfContext()
    const [stages, setStages] = React.useState<Record<string, number | null>>(Object.fromEntries(DEALS.map(deal => [deal.id, deal.stage])))
    return <Stack styles={{ root: { maxWidth: 420 } }}>
        <Form.Ui.Section label='Pipeline' layout={{ lg: 1 }}>
            {DEALS.map(deal => <Form.Ui.Cell key={deal.id} id={deal.id} label={deal.name}>
                <OptionSet
                    context={context}
                    parameters={{
                        value: { raw: stages[deal.id], attributes: { Options: STAGES } },
                        EnableOptionSetColors: { raw: true },
                    }}
                    onNotifyOutputChanged={outputs => setStages({ ...stages, [deal.id]: outputs.value ?? null })} />
            </Form.Ui.Cell>)}
        </Form.Ui.Section>
    </Stack>
}
