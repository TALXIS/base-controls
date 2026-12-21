import React from 'react'
import { Pivot, PivotItem, Stack } from '@fluentui/react'
import { Flag } from './Flag'
import { ILanguage, LANGUAGES } from './languages'

export const LanguagePicker = (props: { language: ILanguage; onChange: (language: ILanguage) => void }) => <Pivot
    headersOnly
    linkFormat='tabs'
    aria-label='Language'
    selectedKey={props.language.key}
    onLinkClick={item => props.onChange(LANGUAGES.find(language => language.key === item?.props.itemKey)!)}
    styles={{ root: { marginBottom: 12 } }}>
    {LANGUAGES.map(language => <PivotItem
        key={language.key}
        itemKey={language.key}
        headerText={language.name}
        onRenderItemLink={link => <Stack horizontal verticalAlign='center' tokens={{ childrenGap: 8 }}>
            <Flag language={language.key} />
            <span>{link?.headerText}</span>
        </Stack>} />)}
</Pivot>
