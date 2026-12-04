import React from 'react'
import { ITheme, useTheme } from '@talxis/base-controls'
import { mergeStyleSets } from '@fluentui/react'
import { Flag } from './Flag'
import { ILanguage, LANGUAGES } from './languages'

const getStyles = (theme: ITheme) => mergeStyleSets({
    picker: { display: 'inline-flex', flexWrap: 'wrap', gap: 4, padding: 4, marginBottom: 12, borderRadius: 10, background: theme.palette.neutralLighter },
    option: {
        display: 'flex', alignItems: 'center', gap: 8, padding: '6px 12px', border: 'none', borderRadius: 7, background: 'transparent',
        color: theme.semanticColors.bodyText, font: 'inherit', cursor: 'pointer',
        selectors: { ':hover': { background: theme.palette.neutralLight } },
    },
    selected: {
        background: theme.semanticColors.bodyBackground, boxShadow: theme.effects.elevation4, fontWeight: 600,
        selectors: { ':hover': { background: theme.semanticColors.bodyBackground } },
    },
})

export const LanguagePicker = (props: { language: ILanguage; onChange: (language: ILanguage) => void }) => {
    const theme = useTheme()
    const styles = React.useMemo(() => getStyles(theme), [theme])

    return <div className={styles.picker} role='radiogroup' aria-label='Language'>
        {LANGUAGES.map(language => <button
            key={language.key}
            role='radio'
            aria-checked={language.key === props.language.key}
            className={`${styles.option} ${language.key === props.language.key ? styles.selected : ''}`}
            onClick={() => props.onChange(language)}>
            <Flag language={language.key} />
            <span>{language.name}</span>
        </button>)}
    </div>
}
