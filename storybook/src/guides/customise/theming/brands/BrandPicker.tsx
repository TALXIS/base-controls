import React from 'react'
import { DefaultButton, Stack, Toggle } from '@fluentui/react'
import { useTheme } from '@talxis/frontend'
import { BRANDS, IBrand } from './brands'

interface IBrandPickerProps {
    brand: IBrand
    isDark: boolean
    onBrandChange: (brand: IBrand) => void
    onDarkChange: (isDark: boolean) => void
}

export const BrandPicker = (props: IBrandPickerProps) => {
    //the picker stands outside the brand, on the page's own background
    const { isInverted } = useTheme()
    return <Stack horizontal wrap verticalAlign='center' tokens={{ childrenGap: 8 }}>
        {BRANDS.map(brand => <DefaultButton
            key={brand.name}
            toggle
            checked={brand === props.brand}
            text={brand.name}
            iconProps={{ iconName: brand.iconName, style: { color: isInverted ? brand.dark.primary : brand.light.primary } }}
            onClick={() => props.onBrandChange(brand)} />)}
        <Toggle label='Dark mode' inlineLabel checked={props.isDark} onChange={(_, checked) => props.onDarkChange(!!checked)} styles={{ root: { margin: '0 0 0 8px' } }} />
    </Stack>
}
