import React from 'react'
import dayjs from 'dayjs'
import { Form, usePcfContext } from '@talxis/base-controls'
import { Text } from '@fluentui/react'
import { contact } from './contact'

const GridExample = () => {
    const { formatting } = usePcfContext()
    const [status, setStatus] = React.useState('All changes saved')

    return <div>
        <Form.Root
            enableAutoSave
            onLoad={async () => ({ record: contact })}
            onBeforeSave={() => setStatus('Saving…')}
            onAfterSave={({ success }) => setStatus(success ? `Saved at ${dayjs().format(formatting.dateFormattingInfo.shortTimePattern)}` : 'Not saved: see the message above')}>
            <Form.Notifications />
            <Form.Section label='Contact' layout={{ lg: 1 }}>
                <Form.Field name='fullname'><Form.Cell id='fullname'><Form.Control /></Form.Cell></Form.Field>
                <Form.Field name='jobtitle'><Form.Cell id='jobtitle'><Form.Control /></Form.Cell></Form.Field>
                <Form.Field name='emailaddress1'><Form.Cell id='email'><Form.Control /></Form.Cell></Form.Field>
                <Form.Field name='description'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
            </Form.Section>
        </Form.Root>
        <Text block styles={{ root: { marginTop: 12 } }}>{status}</Text>
    </div>
}
