import React from 'react'
import { Form, IXrmFormContext } from '@talxis/base-controls'
import { account } from './account'
import { FORM_XML } from './formXml'

//your form script, run with a Dataverse-style formContext
const onFormReady = ({ formContext }: { formContext: IXrmFormContext }) => {
    const onHold = formContext.getAttribute('creditonhold')
    const reason = formContext.getAttribute('description')
    const showReason = () => {
        //a two options value comes back as '0' or '1' here
        const isOnHold = Number(onHold.getValue()) === 1
        formContext.getControl('description').setVisible(isOnHold)
        reason.setRequiredLevel(isOnHold ? 'required' : 'none')
    }
    onHold.addOnChange(showReason)
    showReason()
}

const GridExample = () => <Form.Xrm.Root onLoad={async () => ({ record: account, formXml: FORM_XML })} onFormReady={onFormReady} />
