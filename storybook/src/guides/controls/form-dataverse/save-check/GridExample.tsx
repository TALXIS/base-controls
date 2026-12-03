import React from 'react'
import { IXrmFormContext, XrmForm } from '@talxis/base-controls'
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

const GridExample = () => <XrmForm onLoad={async () => ({ record: account, formXml: FORM_XML })} onFormReady={onFormReady} />
