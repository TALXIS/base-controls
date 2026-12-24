import React from 'react'
import { Form } from '@talxis/frontend'
import { Pivot, PivotItem } from '@fluentui/react'
import { customer } from './customer'
import { SALES_FORM } from './salesForm'
import { SERVICE_FORM } from './serviceForm'

const FORMS: Record<string, string> = { sales: SALES_FORM, service: SERVICE_FORM }

const GridExample = () => {
    const [form, setForm] = React.useState('sales')

    return <>
        <Pivot selectedKey={form} onLinkClick={item => setForm(item!.props.itemKey!)} linkFormat='tabs' styles={{ root: { marginBottom: 12 } }}>
            <PivotItem itemKey='sales' headerText='Sales form' />
            <PivotItem itemKey='service' headerText='Service form' />
        </Pivot>
        {/* a form loads its FormXml once, so another form is another key */}
        <Form.Xrm.Root key={form} onLoad={async () => ({ record: customer, formXml: FORMS[form] })} />
    </>
}
