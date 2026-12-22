import React from 'react'
import { DefaultButton, Stack } from '@fluentui/react'
import { Flag } from './Flag'
import { ILanguage, LANGUAGES } from './languages'

export const LanguagePicker = (props: { language: ILanguage; onChange: (language: ILanguage) => void }) => <Stack horizontal wrap tokens={{ childrenGap: 8 }}>
    {LANGUAGES.map(language => <DefaultButton
        key={language.key}
        toggle
        checked={language === props.language}
        text={language.name}
        onRenderIcon={() => <Flag language={language.key} />}
        onClick={() => props.onChange(language)} />)}
</Stack>
