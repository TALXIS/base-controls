import React from 'react'
import { DefaultButton, DialogFooter, PrimaryButton } from '@fluentui/react'
import { Dialog, useForm } from '@talxis/base-controls'

const LIMIT = 20

export const DiscountCheck = () => {
    const form = useForm()
    const [answer, setAnswer] = React.useState<(isConfirmed: boolean) => void>()

    React.useEffect(() => form.addSaveBlocker(async request => {
        if (Number(form.getField('discount').getValue()) <= LIMIT) {
            return
        }
        const isConfirmed = await new Promise<boolean>(resolve => setAnswer(() => resolve))
        setAnswer(undefined)
        request.isBlocked = !isConfirmed
    }), [form])

    return <Dialog
        hidden={!answer}
        onDismiss={() => answer?.(false)}
        dialogContentProps={{ title: `Give more than ${LIMIT}% off?`, subText: `Discounts over ${LIMIT}% need a reason in the sales review.` }}>
        <DialogFooter>
            <PrimaryButton text='Save anyway' onClick={() => answer?.(true)} />
            <DefaultButton text='Go back' onClick={() => answer?.(false)} />
        </DialogFooter>
    </Dialog>
}
