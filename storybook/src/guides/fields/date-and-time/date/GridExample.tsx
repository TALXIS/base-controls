import React from 'react'
import dayjs from 'dayjs'
import { Label, Stack, Text, useTheme } from '@fluentui/react'
import { DateTime, PcfContextProvider, usePcfContext } from '@talxis/base-controls'

const CULTURES = [
    { name: 'Manager in London', culture: 'en-GB', lcid: 2057 },
    { name: 'Manager in New York', culture: 'en-US', lcid: 1033 },
]

interface IOpeningFieldProps {
    opening: Date | null
    onChange: (opening: Date | null) => void
}

const OpeningField = (props: IOpeningFieldProps) => {
    const context = usePcfContext()
    return <DateTime
        context={context}
        parameters={{ value: { raw: props.opening, attributes: { Format: 'DateOnly', Behavior: 2 } } }}
        onNotifyOutputChanged={outputs => props.onChange(outputs.value instanceof Date ? outputs.value : null)} />
}

const GridExample = () => {
    const theme = useTheme()
    const [opening, setOpening] = React.useState<Date | null>(new Date(2026, 2, 16))
    return <Stack tokens={{ childrenGap: 16 }}>
        <Stack horizontal wrap tokens={{ childrenGap: 16 }}>
            {CULTURES.map(culture => <Stack key={culture.culture} tokens={{ childrenGap: 4 }} styles={{ root: { width: 240, padding: 16, borderRadius: 8, background: theme.semanticColors.bodyBackground, boxShadow: theme.effects.elevation8 } }}>
                <Label>{culture.name}</Label>
                <PcfContextProvider userSettings={{ lcid: culture.lcid, formatInfoCultureName: culture.culture }}>
                    <OpeningField opening={opening} onChange={setOpening} />
                </PcfContextProvider>
                <Text variant="small" styles={{ root: { color: theme.semanticColors.bodySubtext } }}>{culture.culture}</Text>
            </Stack>)}
        </Stack>
        <Text>Store opens on <b>{opening ? dayjs(opening).format('dddd D MMMM YYYY') : 'no date yet'}</b></Text>
    </Stack>
}
