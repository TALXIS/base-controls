import { Form } from '@talxis/frontend'
import type { IRecord } from '@talxis/frontend/data'

const SECTIONS = [
    { label: 'Ticket', columns: 2, fields: ['subject', 'customer', 'status', 'priority', 'agent', 'due'] },
    { label: 'Problem and solution', columns: 1, fields: ['description', 'solution'] },
]

//edits the record the card draws, so the board follows
export const TicketForm = (props: { ticket: IRecord }) => <Form.Root onLoad={async () => ({ record: props.ticket })}>
    <Form.Ribbon />
    <Form.Notifications />
    {SECTIONS.map(section => <Form.Section key={section.label} label={section.label} layout={{ lg: section.columns }} cellLabelPosition='Top'>
        {section.fields.map(name => <Form.Field key={name} name={name}>
            <Form.Cell id={name}><Form.Control /></Form.Cell>
        </Form.Field>)}
    </Form.Section>)}
</Form.Root>
