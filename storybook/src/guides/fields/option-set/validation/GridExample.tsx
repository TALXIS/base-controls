import React from 'react'
import { Label, PrimaryButton, Stack, Text, useTheme } from '@fluentui/react'
import { OptionSet, usePcfContext } from '@talxis/base-controls'
import { RETURN_REASONS } from './reasons'

const GridExample = () => {
    const context = usePcfContext()
    const theme = useTheme()
    const [reason, setReason] = React.useState<number | null>(null)
    const error = reason === null ? 'Tell us why you are returning it.' : undefined
    return <Stack tokens={{ childrenGap: 12 }} styles={{ root: {
        maxWidth: 380, margin: 4, padding: 20, borderRadius: 8, boxShadow: theme.effects.elevation8, background: theme.semanticColors.bodyBackground,
    } }}>
        <Text variant='xLarge'>Return a trail jacket</Text>
        <Stack>
            <Label required>Reason</Label>
            <OptionSet
                context={context}
                parameters={{
                    value: { raw: reason, attributes: { Options: RETURN_REASONS }, error: !!error, errorMessage: error },
                    ShowErrorMessage: { raw: true },
                    EnableDeleteButton: { raw: true },
                }}
                onNotifyOutputChanged={outputs => setReason(outputs.value ?? null)} />
        </Stack>
        <PrimaryButton text='Send return' iconProps={{ iconName: 'Undo' }} disabled={!!error} styles={{ root: { alignSelf: 'flex-start' } }} />
    </Stack>
}
