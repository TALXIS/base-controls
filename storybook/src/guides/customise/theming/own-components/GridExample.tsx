import React from 'react'
import { Card, Field, ThemeProvider, useTheme, useThemeBuilder } from '@talxis/base-controls'
import { Icon, Persona, PersonaSize, Stack, SwatchColorPicker } from '@fluentui/react'

const TEAM = [
    { name: 'Marta Nowak', role: 'Store manager', status: 'On site', color: '#107c10' },
    { name: 'Pieter Claes', role: 'Fit-out lead', status: 'Travelling', color: '#0f6cbd' },
    { name: 'Giulia Romano', role: 'Buyer', status: 'On leave', color: '#ca5010' },
]

const BRANDS = [
    { id: 'espresso', label: 'Espresso', color: '#8a5a3b', darkColor: '#e0a878' },
    { id: 'berry', label: 'Berry', color: '#b4236c', darkColor: '#f28cc0' },
    { id: 'teal', label: 'Teal', color: '#038387', darkColor: '#4fd1c5' },
]

const TeamCard = () => {
    const { palette } = useTheme()
    return <Card.Root>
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
    </Card.Root>
}

const GridExample = () => {
    const [brand, setBrand] = React.useState(BRANDS[0])
    const light = useThemeBuilder({ colors: { primary: brand.color, background: '#fbf7f2', text: '#2b211a' } })
    const dark = useThemeBuilder({ colors: { primary: brand.darkColor, background: '#1e1815', text: '#f6ebe3' } })

    return <Stack tokens={{ childrenGap: 12 }}>
        <SwatchColorPicker
            columnCount={BRANDS.length}
            cellShape='circle'
            cellHeight={24}
            cellWidth={24}
            colorCells={BRANDS}
            selectedId={brand.id}
            onChange={(_, id) => setBrand(BRANDS.find(candidate => candidate.id === id) ?? BRANDS[0])} />
        <Stack horizontal wrap tokens={{ childrenGap: 16 }}>
            <ThemeProvider theme={light} style={{ flex: '1 1 300px', padding: 16 }}>
                <TeamCard />
            </ThemeProvider>
            <ThemeProvider theme={dark} style={{ flex: '1 1 300px', padding: 16 }}>
                <TeamCard />
            </ThemeProvider>
        </Stack>
    </Stack>
}
