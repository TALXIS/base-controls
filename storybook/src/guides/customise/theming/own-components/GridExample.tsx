import React from 'react'
import { Card, Field, ThemeProvider, useTheme, useThemeBuilder } from '@talxis/base-controls'
import { Icon, Persona, PersonaSize, Stack } from '@fluentui/react'

const TEAM = [
    { name: 'Marta Nowak', role: 'Store manager', status: 'On site', color: '#107c10' },
    { name: 'Pieter Claes', role: 'Fit-out lead', status: 'Travelling', color: '#0f6cbd' },
    { name: 'Giulia Romano', role: 'Buyer', status: 'On leave', color: '#ca5010' },
]

const TeamCard = () => {
    const { palette } = useTheme()
    return <Card>
        <Card.Header>
            <Card.Header.Start>
                <Icon iconName='People' style={{ color: palette.themePrimary, fontSize: 18 }} />
                <Card.Title>Kraków opening team</Card.Title>
            </Card.Header.Start>
        </Card.Header>
        <Card.Body>
            <Stack tokens={{ childrenGap: 12 }}>
                {TEAM.map(person => <Stack key={person.name} horizontal horizontalAlign='space-between' verticalAlign='center'>
                    <Persona text={person.name} secondaryText={person.role} size={PersonaSize.size40} />
                    <Field.OptionSet label={person.status} color={person.color} />
                </Stack>)}
            </Stack>
        </Card.Body>
    </Card>
}

const GridExample = () => {
    const light = useThemeBuilder({ colors: { primary: '#8a5a3b', background: '#fbf7f2', text: '#2b211a' } })
    const dark = useThemeBuilder({ colors: { primary: '#e0a878', background: '#1e1815', text: '#f6ebe3' } })

    return <Stack horizontal wrap tokens={{ childrenGap: 16 }}>
        <ThemeProvider theme={light} style={{ flex: '1 1 300px', padding: 16 }}>
            <TeamCard />
        </ThemeProvider>
        <ThemeProvider theme={dark} style={{ flex: '1 1 300px', padding: 16 }}>
            <TeamCard />
        </ThemeProvider>
    </Stack>
}
