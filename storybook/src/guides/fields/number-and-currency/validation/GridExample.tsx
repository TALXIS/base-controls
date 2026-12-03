import React from 'react'
import { Label, Stack, Text } from '@fluentui/react'
import { Decimal, usePcfContext } from '@talxis/base-controls'

const getDiscountError = (discount: number | null) => {
    if (discount !== null && (discount < 0 || discount > 50)) {
        return 'A discount is between 0 and 50 %.'
    }
    return undefined
}

const GridExample = () => {
    const context = usePcfContext()
    const [discount, setDiscount] = React.useState<number | null>(65)
    const [isNotANumber, setIsNotANumber] = React.useState(false)
    const error = isNotANumber ? 'Enter a number, such as 12.5.' : getDiscountError(discount)
    return <Stack tokens={{ childrenGap: 8 }} styles={{ root: { maxWidth: 360 } }}>
        <Label>Discount (%)</Label>
        <Decimal
            context={context}
            parameters={{
                value: { raw: discount, type: 'Decimal', attributes: { Precision: 1 }, error: !!error, errorMessage: error },
                ShowErrorMessage: { raw: true },
            }}
            onNotifyOutputChanged={outputs => {
                //text that is not a number is reported as the text itself
                const reported: unknown = outputs.value
                setIsNotANumber(typeof reported === 'string')
                setDiscount(typeof reported === 'number' ? reported : null)
            }} />
        <Text>{error ? 'Not ready to save' : `Ready to save: ${discount ?? 'empty'}`}</Text>
    </Stack>
}
