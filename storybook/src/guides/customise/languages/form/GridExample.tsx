import React from 'react'
import { CZECH_LABELS, Form, LabelsProvider, PcfContextProvider } from '@talxis/base-controls'
import { customer } from './customer'

const FIELDS = ['name', 'telephone', 'creditlimit', 'customersince', 'ordertime', 'isactive']

const GridExample = () => <PcfContextProvider userSettings={{ lcid: 1029, formatInfoCultureName: 'cs-CZ' }}>
    <LabelsProvider labels={CZECH_LABELS}>
        <Form.Root onLoad={async () => ({ record: customer })}>
            <Form.Ribbon />
            <Form.Notifications />
            <Form.Section label='Zákazník' layout={{ lg: 2 }}>
                {FIELDS.map(name => <Form.Field key={name} name={name}><Form.Cell><Form.Control /></Form.Cell></Form.Field>)}
            </Form.Section>
        </Form.Root>
    </LabelsProvider>
</PcfContextProvider>
