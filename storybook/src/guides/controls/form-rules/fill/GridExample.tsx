import React from 'react'
import { Form, IFormApi } from '@talxis/base-controls'
import { Dropdown } from '@fluentui/react'
import { company, REGISTER } from './company'

const GridExample = () => {
    const [api, setApi] = React.useState<IFormApi>()

    const fillFrom = (companyNumber: string) => {
        const entry = REGISTER.find(item => item.companynumber === companyNumber)
        if (!api || !entry) {
            return
        }
        Object.entries(entry).forEach(([name, value]) => api.getField(name).setValue(value))
    }

    return <div>
        <Dropdown
            label='Fill in from the company register'
            placeholder='Pick a company'
            disabled={!api}
            options={REGISTER.map(item => ({ key: item.companynumber, text: `${item.name} (${item.companynumber})` }))}
            onChange={(_, option) => option && fillFrom(String(option.key))}
            styles={{ root: { maxWidth: 360, marginBottom: 12 } }} />
        <Form.Root onLoad={async () => ({ record: company })} onFormReady={setApi}>
            <Form.Ribbon />
            <Form.Section label='Company' layout={{ lg: 2 }}>
                <Form.Field name='companynumber'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
                <Form.Field name='name'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
                <Form.Field name='street'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
                <Form.Field name='city'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
                <Form.Field name='employees'><Form.Cell id='employees'><Form.Control /></Form.Cell></Form.Field>
            </Form.Section>
        </Form.Root>
    </div>
}
