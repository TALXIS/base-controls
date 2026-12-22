import React from 'react'
import { App, useThemeBuilder } from '@talxis/frontend'
import { Label, mergeStyles, mergeStyleSets, Stack, SwatchColorPicker } from '@fluentui/react'
import { Controls } from './Controls'
import { Palette } from './Palette'

const ACCENTS = [
    { id: 'teal', label: 'Teal', color: '#038387' },
    { id: 'cobalt', label: 'Cobalt', color: '#3a5bd9' },
    { id: 'coral', label: 'Coral', color: '#ff6f61' },
    { id: 'amber', label: 'Amber', color: '#f2a900' },
    { id: 'lilac', label: 'Lilac', color: '#a98bf5' },
]

const PAPERS = [
    { id: 'white', label: 'White', color: '#ffffff', text: '#242424' },
    { id: 'sand', label: 'Sand', color: '#f6efe4', text: '#33291c' },
    { id: 'sky', label: 'Sky', color: '#e8f1fb', text: '#14273d' },
    { id: 'forest', label: 'Forest', color: '#12372a', text: '#eaf5ef' },
    { id: 'navy', label: 'Navy', color: '#101a33', text: '#e6ecff' },
]

const APP_CLASS = mergeStyles({ marginTop: 16, padding: 20, borderRadius: 8 })

const styles = mergeStyleSets({
    code: { padding: '8px 12px', borderRadius: 4, whiteSpace: 'pre-wrap', fontFamily: 'Consolas, Menlo, monospace', fontSize: 13 },
})

const GridExample = () => {
    const [accent, setAccent] = React.useState(ACCENTS[0])
    const [paper, setPaper] = React.useState(PAPERS[0])
    const colors = { primary: accent.color, background: paper.color, text: paper.text }
    const theme = useThemeBuilder({ colors })

    return <>
        <Stack horizontal wrap tokens={{ childrenGap: 32 }}>
            <Stack>
                <Label>Accent</Label>
                <SwatchColorPicker columnCount={5} cellShape='circle' cellHeight={32} cellWidth={32} colorCells={ACCENTS} selectedId={accent.id}
                    onChange={(_, id) => setAccent(ACCENTS.find(cell => cell.id === id) ?? accent)} />
            </Stack>
            <Stack>
                <Label>Background and text</Label>
                <SwatchColorPicker columnCount={5} cellShape='square' cellHeight={32} cellWidth={32} colorCells={PAPERS} selectedId={paper.id}
                    onChange={(_, id) => setPaper(PAPERS.find(cell => cell.id === id) ?? paper)} />
            </Stack>
        </Stack>
        <App appTheme={theme} className={APP_CLASS}>
            <Stack tokens={{ childrenGap: 20 }}>
                <div className={styles.code} style={{ background: theme.palette.neutralLighter }}>
                    {`createThemeBuilder({ colors: { primary: '${colors.primary}', background: '${colors.background}', text: '${colors.text}' } })`}
                </div>
                <Palette />
                <Controls />
            </Stack>
        </App>
    </>
}
