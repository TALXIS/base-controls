import React from 'react'
import { ThemeProvider, useThemeBuilder } from '@talxis/frontend'
import { Stack, SwatchColorPicker } from '@fluentui/react'
import { TeamCard } from './TeamCard'

const BRANDS = [
    { id: 'espresso', label: 'Espresso', color: '#8a5a3b', darkColor: '#e0a878' },
    { id: 'berry', label: 'Berry', color: '#b4236c', darkColor: '#f28cc0' },
    { id: 'teal', label: 'Teal', color: '#038387', darkColor: '#4fd1c5' },
]

const GridExample = () => {
    const [brand, setBrand] = React.useState(BRANDS[0])
    const light = useThemeBuilder({ colors: { primary: brand.color, background: '#fbf7f2', text: '#2b211a' } })
    const dark = useThemeBuilder({ colors: { primary: brand.darkColor, background: '#1e1815', text: '#f6ebe3' } })

    return <Stack tokens={{ childrenGap: 12 }}>
        <SwatchColorPicker
            columnCount={BRANDS.length}
            cellShape='circle'
            cellHeight={28}
            cellWidth={28}
            colorCells={BRANDS}
            selectedId={brand.id}
            onChange={(_, id) => setBrand(BRANDS.find(candidate => candidate.id === id) ?? BRANDS[0])} />
        <Stack horizontal wrap tokens={{ childrenGap: 16 }}>
            {[light, dark].map(theme => <ThemeProvider key={theme.id} theme={theme} style={{ flex: '1 1 300px', padding: 16, borderRadius: 8 }}>
                <TeamCard />
            </ThemeProvider>)}
        </Stack>
    </Stack>
}
