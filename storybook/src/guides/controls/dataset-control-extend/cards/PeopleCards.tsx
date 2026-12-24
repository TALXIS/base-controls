import React from 'react'
import { ITheme, mergeStyleSets, Persona, PersonaSize, Text } from '@fluentui/react'
import { Field, useDataProviderEvents, useTheme } from '@talxis/frontend'
import { IRecord } from '@talxis/frontend/data'

const getStyles = (theme: ITheme) => mergeStyleSets({
    cards: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 280px), 1fr))',
        gap: 16,
        padding: '12px 2px',
    },
    card: {
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
        padding: 16,
        borderRadius: 8,
        border: `1px solid ${theme.palette.neutralLight}`,
        boxShadow: theme.effects.elevation4,
    },
    line: {
        display: 'flex',
        justifyContent: 'space-between',
        gap: 8,
    },
})

const PersonCard = (props: { person: IRecord; styles: ReturnType<typeof getStyles> }) => {
    const { person, styles } = props
    const today = person.getDataProvider().getColumnsMap().today.metadata?.OptionSet?.find(option => option.Value === Number(person.getValue('today')))

    return <div className={styles.card}>
        <Persona
            text={person.getFormattedValue('name') ?? ''}
            secondaryText={person.getFormattedValue('role') ?? ''}
            size={PersonaSize.size48}
            initialsTextColor='white'
            styles={({ theme }) => ({ secondaryText: { color: theme.semanticColors.bodyText } })}
        />
        <div className={styles.line}>
            <Text>{person.getFormattedValue('city')}</Text>
            <Field.OptionSet label={today?.Label} color={today?.Color} />
        </div>
    </div>
}

export const PeopleCards = () => {
    const provider = useDataProviderEvents(['onNewDataLoaded'])
    const theme = useTheme()
    const styles = React.useMemo(() => getStyles(theme), [theme])
    return <div className={styles.cards}>
        {provider.getRecords().map(person => <PersonCard key={person.getRecordId()} person={person} styles={styles} />)}
    </div>
}
