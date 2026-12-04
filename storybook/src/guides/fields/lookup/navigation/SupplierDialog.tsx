import React from 'react'
import { DefaultButton, Dialog, DialogFooter, PrimaryButton, TextField } from '@fluentui/react'
import { ISupplier } from './suppliers'

export interface ISupplierDialogProps {
    /** The supplier to show; a new one is asked for when it is missing. */
    supplier?: ISupplier
    onSave: (name: string) => void
    onClose: () => void
}

export const SupplierDialog = (props: ISupplierDialogProps) => {
    const [name, setName] = React.useState('')
    const { supplier } = props
    return <Dialog hidden={false} onDismiss={props.onClose} dialogContentProps={{
        title: supplier ? supplier.name : 'New supplier',
        subText: supplier ? `${supplier.category} · approved supplier` : 'Your own form opens in place of the Dataverse one.',
    }}>
        {!supplier && <TextField label='Name' value={name} onChange={(event, text) => setName(text ?? '')} autoFocus />}
        <DialogFooter>
            {!supplier && <PrimaryButton text='Save' disabled={!name} onClick={() => props.onSave(name)} />}
            <DefaultButton text='Close' onClick={props.onClose} />
        </DialogFooter>
    </Dialog>
}
