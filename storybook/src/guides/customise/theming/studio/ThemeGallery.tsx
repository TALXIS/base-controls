import React from 'react'
import { Callout, IThemeColors } from '@talxis/base-controls'
import { ChoiceGroup, DefaultButton, Stack, SwatchColorPicker, Text } from '@fluentui/react'
import { ACCENTS, IPresetTheme, PRESET_THEMES } from './themes'

const getPreview = ({ primary, background, text }: IThemeColors) => 'data:image/svg+xml,' + encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="96" height="56"><rect width="96" height="56" rx="4" fill="${background}"/>` +
    `<rect width="96" height="12" fill="${primary}"/><rect x="10" y="22" width="60" height="5" rx="2" fill="${text}"/>` +
    `<rect x="10" y="32" width="40" height="5" rx="2" fill="${text}" opacity="0.6"/><rect x="10" y="42" width="26" height="8" rx="2" fill="${primary}"/></svg>`)

const OPTIONS = PRESET_THEMES.map(preset => ({
    key: preset.name,
    text: preset.name,
    imageSrc: getPreview(preset.colors),
    selectedImageSrc: getPreview(preset.colors),
    imageSize: { width: 96, height: 56 },
}))

interface IThemeGalleryProps {
    preset: IPresetTheme
    accent?: string
    onPresetChange: (preset: IPresetTheme) => void
    onAccentChange: (accent: string) => void
}

export const ThemeGallery = (props: IThemeGalleryProps) => {
    const [isPickerOpen, setIsPickerOpen] = React.useState(false)
    const buttonRef = React.useRef<HTMLDivElement>(null)

    return <Stack horizontal wrap verticalAlign='end' tokens={{ childrenGap: 12 }} style={{ marginBottom: 16 }}>
        <ChoiceGroup
            label='Theme'
            selectedKey={props.preset.name}
            options={OPTIONS}
            onChange={(_, option) => props.onPresetChange(PRESET_THEMES.find(preset => preset.name === option?.key)!)} />
        <div ref={buttonRef}>
            <DefaultButton text='Custom accent' iconProps={{ iconName: 'Color' }} checked={!!props.accent} onClick={() => setIsPickerOpen(true)} />
        </div>
        {isPickerOpen && <Callout target={buttonRef} onDismiss={() => setIsPickerOpen(false)} setInitialFocus>
            <Stack tokens={{ childrenGap: 8, padding: 16 }}>
                <Text variant='mediumPlus'>Accent on {props.preset.name}</Text>
                <SwatchColorPicker
                    columnCount={4}
                    cellShape='circle'
                    cellHeight={32}
                    cellWidth={32}
                    cellMargin={10}
                    colorCells={ACCENTS}
                    selectedId={ACCENTS.find(cell => cell.color === props.accent)?.id}
                    onChange={(_, __, color) => color && props.onAccentChange(color)} />
            </Stack>
        </Callout>}
    </Stack>
}
