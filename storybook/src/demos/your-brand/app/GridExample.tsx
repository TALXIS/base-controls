import { AppThemeProvider, useTheme, useThemeBuilder } from '@talxis/base-controls'
import { StoreOpenings } from './StoreOpenings'

//the brand's accent, background and text, for light pages and for dark ones
const BRAND = {
    light: { primary: '#6f4e37', background: '#fbf8f4', text: '#2b211a' },
    dark: { primary: '#d4a373', background: '#1f1813', text: '#f3ebe3' },
}

const GridExample = () => {
    //the page around the app says whether it is dark
    const isDark = useTheme().isInverted
    const theme = useThemeBuilder({ colors: isDark ? BRAND.dark : BRAND.light })

    return <AppThemeProvider theme={theme}>
        {/* a control reads the theme as it mounts */}
        <StoreOpenings key={theme.id} />
    </AppThemeProvider>
}
