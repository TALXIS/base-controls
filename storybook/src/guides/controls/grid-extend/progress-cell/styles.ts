import { IStyle, ITheme, mergeStyleSets } from '@fluentui/react'
import type { ProgressMeterLevel } from './ProgressMeter'

const getLevelColor = (theme: ITheme, level: ProgressMeterLevel) => {
    switch (level) {
        case 'blocked':
            return theme.semanticColors.errorIcon
        case 'atRisk':
            return theme.semanticColors.severeWarningIcon
        default:
            return theme.semanticColors.successIcon
    }
}

const SEGMENT: IStyle = { width: 8, height: 16, borderRadius: 3 }

export const getProgressMeterStyles = (theme: ITheme, level: ProgressMeterLevel) => {
    const color = getLevelColor(theme, level)
    return mergeStyleSets({
        root: {
            display: 'flex',
            alignItems: 'center',
            alignSelf: 'center',
            gap: 10,
            padding: '0 9px',
        },
        segments: {
            display: 'flex',
            gap: 3,
        },
        filled: [SEGMENT, { background: color }],
        empty: [SEGMENT, { background: theme.palette.neutralQuaternaryAlt }],
        text: {
            fontWeight: 600,
            fontVariantNumeric: 'tabular-nums',
            color: theme.semanticColors.bodyText,
        },
        done: {
            fontSize: 16,
            color,
        },
    })
}
