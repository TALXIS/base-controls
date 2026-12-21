import React from 'react'
import { Form } from '@talxis/base-controls'
import { Text } from '@fluentui/react'
import { account } from './account'
import { StarRating } from './StarRating'

const GridExample = () => {
    const [satisfaction, setSatisfaction] = React.useState(String(account.getValue('satisfaction')))

    return <div>
        <Form.Root
            onLoad={async () => ({ record: account })}
            onFieldValueChanged={(name, value) => name === 'satisfaction' && setSatisfaction(String(value))}>
            <Form.Ribbon />
            <Form.Section label='Account' layout={{ lg: 1 }}>
                <Form.Field name='name'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
                <Form.Field name='satisfaction'>
                    <Form.Cell><Form.Control components={{ onRenderControl: props => <StarRating {...props} /> }} /></Form.Cell>
                </Form.Field>
                <Form.Field name='feedback'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
            </Form.Section>
        </Form.Root>
        <Text block styles={{ root: { marginTop: 12 } }}>Satisfaction in the record: {satisfaction}</Text>
    </div>
}
