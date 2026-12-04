import React from 'react'
import { Icon, Label, Stack, Text, useTheme } from '@fluentui/react'
import { MultiSelectOptionSet, usePcfContext } from '@talxis/base-controls'
import { DAYS } from './days'

const MAX_DAYS = 3

const getDaysError = (days: number[] | null) => {
    if (!days?.length) {
        return 'Pick at least one delivery day.'
    }
    return days.length > MAX_DAYS ? `We deliver on ${MAX_DAYS} days a week at most.` : undefined
}

const GridExample = () => {
    const context = usePcfContext()
    const theme = useTheme()
    const [days, setDays] = React.useState<number[] | null>([1, 2, 3, 5])
    const error = getDaysError(days)
    return <Stack tokens={{ childrenGap: 12 }} styles={{ root: {
        maxWidth: 400, margin: 4, padding: 20, borderRadius: 8, boxShadow: theme.effects.elevation8, background: theme.semanticColors.bodyBackground,
    } }}>
        <Stack horizontal verticalAlign='center' tokens={{ childrenGap: 8 }}>
            <Icon iconName='Shop' styles={{ root: { fontSize: 20, color: theme.palette.themePrimary } }} />
            <Text variant='xLarge'>Fresh produce plan</Text>
        </Stack>
        <Stack>
            <Label required>Delivery days</Label>
            <MultiSelectOptionSet
                context={context}
                parameters={{
                    value: { raw: days, attributes: { Options: DAYS }, error: !!error, errorMessage: error },
                    ShowErrorMessage: { raw: true },
                }}
                onNotifyOutputChanged={outputs => setDays(outputs.value ?? null)} />
        </Stack>
    </Stack>
}
