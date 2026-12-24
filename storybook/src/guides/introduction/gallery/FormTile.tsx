import { createMemoryRecord, Form } from '@talxis/frontend'
import { DataTypes, DateTimeBehavior } from '@talxis/frontend/data'

const contact = createMemoryRecord({
    columns: [
        { name: 'fullname', displayName: 'Name', dataType: DataTypes.SingleLineText },
        { name: 'email', displayName: 'Email', dataType: DataTypes.SingleLineEmail },
        { name: 'phone', displayName: 'Phone', dataType: DataTypes.SingleLinePhone },
        { name: 'website', displayName: 'Website', dataType: DataTypes.SingleLineUrl },
        { name: 'birthday', displayName: 'Birthday', dataType: DataTypes.DateAndTimeDateOnly, metadata: { Behavior: DateTimeBehavior.DateOnly } },
        { name: 'level', displayName: 'Level', dataType: DataTypes.OptionSet, metadata: { OptionSet: [
            { Value: 1, Label: 'Bronze', Color: '#a5673f' },
            { Value: 2, Label: 'Silver', Color: '#8a8886' },
            { Value: 3, Label: 'Gold', Color: '#c19c00' },
        ] } },
        { name: 'newsletter', displayName: 'Newsletter', dataType: DataTypes.TwoOptions },
        { name: 'spend', displayName: 'Spend', dataType: DataTypes.Currency },
    ],
    data: { contactid: 'c1', fullname: 'Anna Novak', email: 'anna@contoso.example', phone: '+44 20 7946 0101', website: 'https://contoso.example', birthday: '1990-05-14', level: 3, newsletter: true, spend: 18250 },
    metadata: { PrimaryIdAttribute: 'contactid', PrimaryNameAttribute: 'fullname' },
})

const FIELDS = ['fullname', 'email', 'phone', 'website', 'birthday', 'level', 'newsletter', 'spend']

export const FormTile = () => <Form.Root onLoad={async () => ({ record: contact })}>
    <Form.Section label='Contact' layout={{ lg: 2 }} cellLabelPosition='Top'>
        {FIELDS.map(name => <Form.Field key={name} name={name}><Form.Cell><Form.Control /></Form.Cell></Form.Field>)}
    </Form.Section>
</Form.Root>
