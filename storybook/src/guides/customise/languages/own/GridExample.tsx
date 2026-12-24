import React from 'react'
import { App } from '@talxis/frontend'
import { Pivot, PivotItem } from '@fluentui/react'
import { Basket } from './Basket'
import { LANGUAGES } from './labels'

const GridExample = () => {
    const [key, setKey] = React.useState('en')
    const language = LANGUAGES.find(candidate => candidate.key === key)!

    return <>
        <Pivot headersOnly selectedKey={key} onLinkClick={item => setKey(item!.props.itemKey!)} styles={{ root: { marginBottom: 12 } }}>
            {LANGUAGES.map(({ key, name }) => <PivotItem key={key} itemKey={key} headerText={name} />)}
        </Pivot>
        <App userSettings={{ lcid: language.lcid, formatInfoCultureName: language.culture }} labels={language}>
            <Basket />
        </App>
    </>
}
