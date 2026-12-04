import React from 'react'
import { getTintColors, ThemeProvider, useTheme, useThemeBuilder } from '@talxis/base-controls'
import { Persona, PersonaSize, Stack, Text } from '@fluentui/react'

const TEAM = [
    { name: 'Marta Nowak', role: 'Store manager', status: 'On site', hue: '#107c10' },
    { name: 'Pieter Claes', role: 'Fit-out lead', status: 'Travelling', hue: '#0f6cbd' },
    { name: 'Giulia Romano', role: 'Buyer', status: 'On leave', hue: '#ca5010' },
]

const StatusTag = (props: { text: string; hue: string }) => {
    const colors = getTintColors(props.hue, useTheme())
    return <span style={{ padding: '2px 10px', borderRadius: 12, background: colors.background, color: colors.text, border: `1px solid ${colors.border}` }}>
        {props.text}
    </span>
}

const TeamCard = () => {
    const { semanticColors, palette, effects } = useTheme()
    return <div style={{ padding: 16, borderRadius: effects.roundedCorner6, background: semanticColors.bodyStandoutBackground, boxShadow: effects.elevation8 }}>
        <Text variant='large' block style={{ color: palette.themePrimary, fontWeight: 600, marginBottom: 8 }}>Kraków opening team</Text>
        {TEAM.map(person => <Stack key={person.name} horizontal horizontalAlign='space-between' verticalAlign='center' tokens={{ childrenGap: 12 }} style={{ padding: '10px 0', borderTop: `1px solid ${semanticColors.bodyDivider}` }}>
            <Persona text={person.name} secondaryText={person.role} size={PersonaSize.size40} />
            <StatusTag text={person.status} hue={person.hue} />
        </Stack>)}
    </div>
}

const GridExample = () => {
    const light = useThemeBuilder({ colors: { primary: '#8a5a3b', background: '#fbf7f2', text: '#2b211a' } })
    const dark = useThemeBuilder({ colors: { primary: '#e0a878', background: '#1e1815', text: '#f6ebe3' } })

    return <Stack horizontal wrap tokens={{ childrenGap: 16 }}>
        <ThemeProvider theme={light} style={{ flex: '1 1 300px', padding: 20, borderRadius: 8 }}>
            <TeamCard />
        </ThemeProvider>
        <ThemeProvider theme={dark} style={{ flex: '1 1 300px', padding: 20, borderRadius: 8 }}>
            <TeamCard />
        </ThemeProvider>
    </Stack>
}
