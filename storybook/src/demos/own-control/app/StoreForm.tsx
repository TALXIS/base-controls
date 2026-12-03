import { Form } from '@talxis/base-controls'
import type { IRecord } from '@talxis/client-libraries'
import { FootfallForecast } from './FootfallForecast'
import { OpeningPlan } from './OpeningPlan'

//edits the same record the list shows
export const StoreForm = (props: { store: IRecord }) => {
    //one field per column the list shows after Edit columns
    const columns = props.store.getColumns().filter(column => !column.isHidden)

    return <Form.Root onLoad={async () => ({ record: props.store })}>
        <Form.Ribbon />
        <Form.Section label='Details' layout={{ lg: 2 }} cellLabelPosition='Top'>
            {columns.map(column => <Form.Field key={column.name} name={column.name}>
                <Form.Cell><Form.Control /></Form.Cell>
            </Form.Field>)}
        </Form.Section>
        {/* a control of your own in a section of the form */}
        <Form.Section label='Forecast'>
            <FootfallForecast storeId={props.store.getRecordId()} />
        </Form.Section>
        <Form.Section label='Opening plan'>
            <OpeningPlan store={props.store} />
        </Form.Section>
    </Form.Root>
}
