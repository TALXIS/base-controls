import React from 'react'
import { DefaultButton, DialogFooter, PrimaryButton } from '@fluentui/react'
import { Dialog, useForm, usePcfContext } from '@talxis/base-controls'

const LIMIT = 20

export const DiscountCheck = () => {
    const form = useForm()
    const { formatting } = usePcfContext()
    const limit = formatting.formatPercent(LIMIT / 100, 0)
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
        dialogContentProps={{ title: `Give more than ${limit} off?`, subText: `Discounts over ${limit} need a reason in the sales review.` }}>
        <DialogFooter>
            <PrimaryButton text='Save anyway' onClick={() => answer?.(true)} />
            <DefaultButton text='Go back' onClick={() => answer?.(false)} />
        </DialogFooter>
    </Dialog>
}
