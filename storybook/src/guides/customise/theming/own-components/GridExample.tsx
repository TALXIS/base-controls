import React from 'react'
import { getTintColors, ThemeProvider, useTheme, useThemeBuilder } from '@talxis/base-controls'
import { Stack, Text } from '@fluentui/react'

const OPENINGS = [
    { name: 'Kraków Kazimierz', date: '12 December', status: 'Fitting out', hue: '#ca5010' },
    { name: 'Ghent Korenmarkt', date: '6 February', status: 'Fitting out', hue: '#ca5010' },
    { name: 'Bologna Santo Stefano', date: '24 April', status: 'Planned', hue: '#8764b8' },
]

const StatusTag = (props: { text: string; hue: string }) => {
    const colors = getTintColors(props.hue, useTheme())
    return <span style={{ padding: '2px 8px', borderRadius: 4, background: colors.background, color: colors.text, border: `1px solid ${colors.border}` }}>
        {props.text}
    </span>
}

const OpeningsCard = () => {
    const { semanticColors, palette, effects } = useTheme()
    return <div style={{ padding: 16, borderRadius: effects.roundedCorner4, background: semanticColors.bodyStandoutBackground, boxShadow: effects.elevation4 }}>
        <Text variant='large' block style={{ color: palette.themePrimary, marginBottom: 8 }}>Next openings</Text>
        {OPENINGS.map(opening => <Stack key={opening.name} horizontal horizontalAlign='space-between' verticalAlign='center' tokens={{ childrenGap: 12 }} style={{ padding: '8px 0', borderTop: `1px solid ${semanticColors.bodyDivider}` }}>
            <Stack>
                <Text>{opening.name}</Text>
                <Text variant='small' style={{ color: semanticColors.bodySubtext }}>{opening.date}</Text>
            </Stack>
            <StatusTag text={opening.status} hue={opening.hue} />
        </Stack>)}
    </div>
}

const GridExample = () => {
    const dark = useThemeBuilder({ colors: { primary: '#d4a373', background: '#1f1813', text: '#f3ebe3' } })
    const light = useThemeBuilder({ colors: { primary: '#6f4e37', background: '#fbf8f4', text: '#2b211a' } })

    return <Stack horizontal wrap tokens={{ childrenGap: 16 }}>
        <ThemeProvider theme={light} style={{ flex: '1 1 280px', padding: 16 }}>
            <OpeningsCard />
        </ThemeProvider>
        <ThemeProvider theme={dark} style={{ flex: '1 1 280px', padding: 16 }}>
            <OpeningsCard />
        </ThemeProvider>
    </Stack>
}
