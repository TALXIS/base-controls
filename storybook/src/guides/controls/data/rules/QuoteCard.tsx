import React from 'react'
import { MessageBar, MessageBarType, Slider, Stack, Text } from '@fluentui/react'
import { useDataProviderEvents } from '@talxis/frontend'

export const QuoteCard = () => {
    const provider = useDataProviderEvents(['onRecordsSelected', 'onRecordColumnValueChanged'])
    const quote = provider.getRecordsMap()[provider.getSelectedRecordIds()[0]]
    if (!quote) {
        return <Text>Pick a quote in the list.</Text>
    }
    const problem = quote.getFields().map(field => field.isValid()).find(result => result.error)

    return <Stack tokens={{ childrenGap: 12 }}>
        <Text variant='mediumPlus'>Quote for {quote.getFormattedValue('customer')}</Text>
        <Slider label='Discount' max={50} value={Number(quote.getValue('discount'))} valueFormat={value => `${value}%`} onChange={value => quote.setValue('discount', value)} />
        <Text variant='xLarge'>{quote.getFormattedValue('total')}</Text>
        <MessageBar messageBarType={problem ? MessageBarType.error : MessageBarType.success}>{problem?.errorMessage ?? 'Ready to send.'}</MessageBar>
    </Stack>
}
