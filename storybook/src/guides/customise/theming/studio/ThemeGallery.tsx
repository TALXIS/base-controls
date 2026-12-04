import React from 'react'
import { Callout, ITheme, IThemeColors, useTheme } from '@talxis/base-controls'
import { Icon, mergeStyleSets, SwatchColorPicker, Text } from '@fluentui/react'
import { ACCENTS, IPresetTheme, PRESET_THEMES } from './themes'

const getStyles = (theme: ITheme) => mergeStyleSets({
    gallery: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(104px, 1fr))', gap: 12, marginBottom: 16 },
    card: {
        padding: 5, border: `1px solid ${theme.semanticColors.bodyDivider}`, borderRadius: 10, background: theme.semanticColors.bodyBackground,
        color: theme.semanticColors.bodyText, font: 'inherit', textAlign: 'left', cursor: 'pointer', boxShadow: theme.effects.elevation4,
        selectors: { ':hover': { boxShadow: theme.effects.elevation8 } },
    },
    selected: { borderColor: theme.palette.themePrimary, boxShadow: `0 0 0 2px ${theme.palette.themePrimary}` },
    preview: { height: 52, borderRadius: 6, overflow: 'hidden', display: 'flex', flexDirection: 'column', gap: 5 },
    bar: { height: 10 },
    line: { height: 4, borderRadius: 2, marginLeft: 8, opacity: 0.7 },
    pill: { height: 9, width: 28, borderRadius: 5, marginLeft: 8 },
    name: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '6px 3px 1px', fontWeight: 600 },
    picker: { padding: 16 },
})

interface IThemeCardProps {
    name: string
    colors: IThemeColors
    selected: boolean
    iconName?: string
    onClick: () => void
}

const ThemeCard = React.forwardRef<HTMLButtonElement, IThemeCardProps>((props, ref) => {
    const theme = useTheme()
    const styles = React.useMemo(() => getStyles(theme), [theme])
    const { primary, background, text } = props.colors
    return <button ref={ref} className={`${styles.card} ${props.selected ? styles.selected : ''}`} aria-pressed={props.selected} onClick={props.onClick}>
        <div className={styles.preview} style={{ background }}>
            <div className={styles.bar} style={{ background: primary }} />
            <div className={styles.line} style={{ background: text, width: '70%' }} />
            <div className={styles.line} style={{ background: text, width: '45%' }} />
            <div className={styles.pill} style={{ background: primary }} />
        </div>
        <div className={styles.name}>
            <span>{props.name}</span>
            {props.iconName && <Icon iconName={props.iconName} />}
        </div>
    </button>
})

interface IThemeGalleryProps {
    preset: IPresetTheme
    accent?: string
    onPresetChange: (preset: IPresetTheme) => void
    onAccentChange: (accent: string) => void
}

export const ThemeGallery = (props: IThemeGalleryProps) => {
    const theme = useTheme()
    const styles = React.useMemo(() => getStyles(theme), [theme])
    const [isPickerOpen, setIsPickerOpen] = React.useState(false)
    const customRef = React.useRef<HTMLButtonElement>(null)
    const accent = props.accent ?? ACCENTS[0].color

    return <div className={styles.gallery}>
        {PRESET_THEMES.map(preset => <ThemeCard
            key={preset.name}
            name={preset.name}
            colors={preset.colors}
            selected={!props.accent && preset.name === props.preset.name}
            iconName={!props.accent && preset.name === props.preset.name ? 'CheckMark' : undefined}
            onClick={() => props.onPresetChange(preset)} />)}
        <ThemeCard
            ref={customRef}
            name='Your accent'
            colors={{ ...props.preset.colors, primary: accent }}
            selected={!!props.accent}
            iconName='Color'
            onClick={() => setIsPickerOpen(true)} />
        {isPickerOpen && <Callout target={customRef} onDismiss={() => setIsPickerOpen(false)} setInitialFocus>
            <div className={styles.picker}>
                <Text variant='mediumPlus' block>Your accent on {props.preset.name}</Text>
                <SwatchColorPicker
                    columnCount={4}
                    cellShape='circle'
                    cellHeight={32}
                    cellWidth={32}
                    cellMargin={10}
                    colorCells={ACCENTS}
                    selectedId={ACCENTS.find(cell => cell.color === props.accent)?.id}
                    onChange={(_, __, color) => color && props.onAccentChange(color)} />
            </div>
        </Callout>}
    </div>
}
