import React from 'react'
import { Form, IXrmFormContext } from '@talxis/base-controls'
import { account } from './account'
import { FORM_XML } from './formXml'

const onFormReady = ({ formContext }: { formContext: IXrmFormContext }) => {
    formContext.data.entity.addOnSave((context: { getEventArgs(): { preventDefault(): void } }) => {
        const website: string | null = formContext.getAttribute('websiteurl').getValue()
        if (website && !website.startsWith('https://')) {
            context.getEventArgs().preventDefault()
            formContext.ui.setFormNotification('The website must start with https://.', 'ERROR', 'website')
            return
        }
        formContext.ui.clearFormNotification('website')
    })
}

const GridExample = () => <Form.Xrm.Root onLoad={async () => ({ record: account, formXml: FORM_XML })} onFormReady={onFormReady} />
