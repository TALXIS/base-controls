import React from 'react'
import { Form } from '@talxis/frontend'
import { IRecord } from '@talxis/frontend/data'

export const SupplierForm = (props: { supplier: IRecord; onSaved: () => void }) => <Form.Root
    onLoad={async () => ({ record: props.supplier })}
    onAfterSave={result => result.success && props.onSaved()}
>
    <Form.Ribbon />
    <Form.Notifications />
    <Form.Section cellLabelPosition='Top' layout={{ lg: 1 }}>
        {['contact', 'phone', 'status', 'note'].map(name => <Form.Field key={name} name={name}>
            <Form.Cell><Form.Control /></Form.Cell>
        </Form.Field>)}
    </Form.Section>
</Form.Root>
