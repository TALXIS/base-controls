import React from 'react'
import { Form } from '@talxis/base-controls'
import type { IRecord } from '@talxis/base-controls/data'
import { OpeningPlan } from './OpeningPlan'

//edits the same record the list shows
export const StoreForm = (props: { store: IRecord }) => {
    //one field per column the list shows after Edit columns
    const columns = props.store.getColumns().filter(column => !column.isHidden)
    const [openingDate, setOpeningDate] = React.useState<Date | null>(props.store.getValue('openingdate'))

    const onFieldValueChanged = (name: string, value: Date | null) => {
        if (name === 'openingdate') {
            setOpeningDate(value)
        }
    }

    return <Form.Root onLoad={async () => ({ record: props.store })} onFieldValueChanged={onFieldValueChanged}>
        <Form.Ribbon />
        <Form.Section label='Details' layout={{ lg: 2 }} cellLabelPosition='Top'>
            {columns.map(column => <Form.Field key={column.name} name={column.name}>
                <Form.Cell><Form.Control /></Form.Cell>
            </Form.Field>)}
        </Form.Section>
        <Form.Section label='Opening plan'>
            <OpeningPlan store={props.store} openingDate={openingDate} />
        </Form.Section>
    </Form.Root>
}
