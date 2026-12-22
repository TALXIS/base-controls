import React from 'react'
import { App, useThemeBuilder } from '@talxis/frontend'
import { mergeStyles } from '@fluentui/react'
import { BrandPicker } from './BrandPicker'
import { BRANDS } from './brands'
import { ProjectsApp } from './ProjectsApp'

const APP_CLASS = mergeStyles({ marginTop: 12, borderRadius: 8, overflow: 'hidden' })

const GridExample = () => {
    const [brand, setBrand] = React.useState(BRANDS[0])
    const [isDark, setIsDark] = React.useState(false)
    const theme = useThemeBuilder({ colors: isDark ? brand.dark : brand.light }, {
        //colours alone need no edit: this one adds the brand's font and corners
        edit: {
            key: brand.name,
            edit: ({ fonts, effects }) => {
                for (const size in fonts) {
                    const font = fonts[size as keyof typeof fonts]
                    font.fontFamily = brand.font ?? font.fontFamily
                }
                effects.roundedCorner2 = brand.corners ?? effects.roundedCorner2
            },
        },
    })

    return <>
        <BrandPicker brand={brand} isDark={isDark} onBrandChange={setBrand} onDarkChange={setIsDark} />
        <App appTheme={theme} className={APP_CLASS}>
            {/* a control keeps the theme it was mounted in */}
            <ProjectsApp key={theme.id} brand={brand} />
        </App>
    </>
}
