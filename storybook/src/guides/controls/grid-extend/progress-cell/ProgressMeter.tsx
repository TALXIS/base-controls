import React from 'react'
import { css, Icon } from '@fluentui/react'
import { useTheme } from '@talxis/base-controls'
import { getProgressMeterStyles } from './styles'

export type ProgressMeterLevel = 'onTrack' | 'atRisk' | 'blocked'

export interface IProgressMeterProps {
    /** From 0 to 100; a value past 100 fills the meter. */
    percent: number
    level: ProgressMeterLevel
    text: string
}

const SEGMENTS = 10

export const ProgressMeter = (props: IProgressMeterProps) => {
    const theme = useTheme()
    const styles = React.useMemo(() => getProgressMeterStyles(theme, props.level), [theme, props.level])
    const filled = Math.round(Math.min(Math.max(props.percent, 0), 100) / 100 * SEGMENTS)

    return <div className={styles.root}>
        <div className={styles.segments}>
            {Array.from({ length: SEGMENTS }, (_, index) => <span key={index} className={css(styles.segment, index < filled && styles.filled)} />)}
        </div>
        <span className={styles.text}>{props.text}</span>
        {props.percent === 100 && <Icon iconName='CompletedSolid' className={styles.done} />}
    </div>
}
