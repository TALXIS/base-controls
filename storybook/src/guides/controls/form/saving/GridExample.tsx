import React from 'react'
import { Form } from '@talxis/base-controls'
import { Text } from '@fluentui/react'
import { account } from './account'

const GridExample = () => {
    const [isDirty, setIsDirty] = React.useState(false)
    const [lastSave, setLastSave] = React.useState('none yet')

    return <div>
        <Form.Root
            onLoad={async () => ({ record: account })}
            onDirtyStateChanged={setIsDirty}
            onBeforeSave={() => setLastSave('saving…')}
            onAfterSave={({ success }) => setLastSave(success ? 'saved' : 'refused')}>
            <Form.Ribbon />
            <Form.Notifications />
            <Form.Section label='Account' layout={{ lg: 1 }}>
                <Form.Field name='name'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
                <Form.Field name='creditlimit'><Form.Cell id='creditlimit'><Form.Control /></Form.Cell></Form.Field>
                <Form.Field name='description'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
            </Form.Section>
        </Form.Root>
        <Text block styles={{ root: { marginTop: 12 } }}>Unsaved changes: {isDirty ? 'yes' : 'no'}</Text>
        <Text block>Last save: {lastSave}</Text>
    </div>
}
