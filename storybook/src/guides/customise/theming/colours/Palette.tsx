import React from 'react'
import { useTheme } from '@talxis/frontend'
import { mergeStyleSets } from '@fluentui/react'

const styles = mergeStyleSets({
    row: { display: 'flex', borderRadius: 4, overflow: 'hidden' },
    shade: { flex: 1, height: 28 },
})

/** The shades the theme worked out from the three colours. */
export const Palette = () => {
    const { palette } = useTheme()
    const rows = [
        [palette.themeLighter, palette.themeLight, palette.themeTertiary, palette.themeSecondary, palette.themePrimary, palette.themeDarkAlt, palette.themeDark, palette.themeDarker],
        [palette.neutralLighterAlt, palette.neutralLighter, palette.neutralLight, palette.neutralQuaternary, palette.neutralTertiary, palette.neutralSecondary, palette.neutralPrimary, palette.neutralDark],
    ]
    return <div>
        {rows.map(row => <div key={row[0]} className={styles.row}>
            {row.map((shade, index) => <div key={index} className={styles.shade} style={{ background: shade }} />)}
        </div>)}
    </div>
}
