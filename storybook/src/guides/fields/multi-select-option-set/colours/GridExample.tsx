import React from 'react'
import { Form, MultiSelectOptionSet, TextField, usePcfContext } from '@talxis/frontend'
import { DIETARY_TAGS } from './tags'

const GridExample = () => {
    const context = usePcfContext()
    const [dish, setDish] = React.useState<string | null>('Mango chickpea curry')
    const [tags, setTags] = React.useState<number[] | null>([1, 3, 4])
    return <Form.Ui.Section label='Lunch menu' cellLabelPosition='Top' layout={{ lg: 3 }}>
        <Form.Ui.Cell id='dish' label='Dish'>
            <TextField
                context={context}
                parameters={{ value: { raw: dish } }}
                onNotifyOutputChanged={outputs => setDish(outputs.value || null)} />
        </Form.Ui.Cell>
        <Form.Ui.Cell id='tags' label='Tags' colspan={2}>
            <MultiSelectOptionSet
                context={context}
                parameters={{
                    value: { raw: tags, attributes: { Options: DIETARY_TAGS } },
                    EnableOptionSetColors: { raw: true },
                }}
                onNotifyOutputChanged={outputs => setTags(outputs.value ?? null)} />
        </Form.Ui.Cell>
    </Form.Ui.Section>
}
