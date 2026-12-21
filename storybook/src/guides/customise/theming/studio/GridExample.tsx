import React from 'react'
import { AppThemeProvider, useThemeBuilder } from '@talxis/base-controls'
import { StoreScreen } from './StoreScreen'
import { ThemeGallery } from './ThemeGallery'
import { PRESET_THEMES } from './themes'

const GridExample = () => {
    const [preset, setPreset] = React.useState(PRESET_THEMES[1])
    const [accent, setAccent] = React.useState<string>()
    const theme = useThemeBuilder({ colors: accent ? { ...preset.colors, primary: accent } : preset.colors })

    return <AppThemeProvider theme={theme} style={{ padding: 16, borderRadius: 8 }}>
        <ThemeGallery
            preset={preset}
            accent={accent}
            onPresetChange={next => {
                setPreset(next)
                setAccent(undefined)
            }}
            onAccentChange={setAccent} />
        {/* a control reads the theme as it mounts */}
        <StoreScreen key={theme.id} />
    </AppThemeProvider>
}
