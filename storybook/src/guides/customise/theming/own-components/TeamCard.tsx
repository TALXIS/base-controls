import React from 'react'
import { Card, Field, getTintColors, ITheme, mixColors, useTheme } from '@talxis/frontend'
import { Icon, mergeStyleSets } from '@fluentui/react'

const TEAM = [
    { name: 'Marta Nowak', role: 'Store manager', initials: 'MN', hours: 38, status: 'On site', color: '#107c10' },
    { name: 'Pieter Claes', role: 'Fit-out lead', initials: 'PC', hours: 24, status: 'Travelling', color: '#0f6cbd' },
    { name: 'Giulia Romano', role: 'Buyer', initials: 'GR', hours: 12, status: 'On leave', color: '#ca5010' },
]

const getStyles = (theme: ITheme) => {
    const { bodyText, bodyBackground, bodyDivider } = theme.semanticColors
    const accent = getTintColors(theme.palette.themePrimary, theme, 'strong')
    return mergeStyleSets({
        icon: { color: theme.palette.themePrimary, fontSize: 18 },
        person: { display: 'grid', gridTemplateColumns: '40px minmax(0, 1fr) auto', alignItems: 'center', gap: 12, padding: '10px 0', borderTop: `1px solid ${bodyDivider}` },
        initials: { display: 'flex', alignItems: 'center', justifyContent: 'center', height: 40, borderRadius: '50%', fontWeight: 600, background: accent.background, color: accent.text },
        role: { fontSize: 12, color: mixColors(bodyText, bodyBackground, 0.7) },
    })
}

/** Holds no colour of its own but the statuses' hues: the rest comes from the theme around it. */
export const TeamCard = () => {
    const theme = useTheme()
    const styles = React.useMemo(() => getStyles(theme), [theme])

    return <Card.Root>
        <Card.Header>
            <Card.Header.Start>
                <Icon iconName='People' className={styles.icon} />
                <Card.Title>Kraków opening team</Card.Title>
            </Card.Header.Start>
        </Card.Header>
        <Card.Body>
            {TEAM.map(person => <div key={person.name} className={styles.person}>
                <div className={styles.initials}>{person.initials}</div>
                <div>
                    <div>{person.name}</div>
                    <div className={styles.role}>{person.role}</div>
                    <Field.Progress percent={person.hours / 40 * 100} text={`${person.hours} h`} />
                </div>
                <Field.OptionSet label={person.status} color={person.color} />
            </div>)}
        </Card.Body>
    </Card.Root>
}
