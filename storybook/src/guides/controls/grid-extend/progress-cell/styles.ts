import { ITheme, mergeStyleSets } from '@fluentui/react'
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

export const getProgressMeterStyles = (theme: ITheme, level: ProgressMeterLevel) => {
    const color = getLevelColor(theme, level)
    return mergeStyleSets({
        root: {
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            minWidth: 0,
        },
        segments: {
            display: 'flex',
            gap: 3,
            padding: 3,
            borderRadius: 6,
            background: theme.palette.neutralLighter,
            flexShrink: 0,
        },
        segment: {
            width: 8,
            height: 16,
            borderRadius: 3,
            background: theme.palette.neutralQuaternaryAlt,
        },
        filled: {
            background: color,
            boxShadow: `0 0 4px ${color}`,
        },
        text: {
            fontWeight: 600,
            fontVariantNumeric: 'tabular-nums',
            color,
        },
        done: {
            fontSize: 16,
            color,
        },
    })
}
