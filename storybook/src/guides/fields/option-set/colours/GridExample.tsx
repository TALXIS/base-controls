import React from 'react'
import { Stack, Text, useTheme } from '@fluentui/react'
import { OptionSet, usePcfContext } from '@talxis/base-controls'
import { DEALS, STAGES } from './deals'

const GridExample = () => {
    const context = usePcfContext()
    const theme = useTheme()
    const [stages, setStages] = React.useState<Record<string, number | null>>(Object.fromEntries(DEALS.map(deal => [deal.id, deal.stage])))
    return <Stack tokens={{ childrenGap: 4 }} styles={{ root: {
        maxWidth: 520, margin: 4, padding: 20, borderRadius: 8, boxShadow: theme.effects.elevation8, background: theme.semanticColors.bodyBackground,
    } }}>
        <Text variant='xLarge' styles={{ root: { marginBottom: 8 } }}>Pipeline</Text>
        {DEALS.map(deal => <Stack key={deal.id} horizontal verticalAlign='center' tokens={{ childrenGap: 12 }} styles={{ root: {
            padding: '8px 0', borderTop: `1px solid ${theme.semanticColors.bodyDivider}`,
        } }}>
            <Stack grow styles={{ root: { minWidth: 0 } }}>
                <Text styles={{ root: { fontWeight: 600 } }}>{deal.name}</Text>
                <Text variant='small' styles={{ root: { color: theme.palette.neutralSecondary } }}>{deal.value}</Text>
            </Stack>
            <Stack styles={{ root: { width: 150 } }}>
                <OptionSet
                    context={context}
                    parameters={{
                        value: { raw: stages[deal.id], attributes: { Options: STAGES } },
                        EnableOptionSetColors: { raw: true },
                    }}
                    onNotifyOutputChanged={outputs => setStages({ ...stages, [deal.id]: outputs.value ?? null })} />
            </Stack>
        </Stack>)}
    </Stack>
}
