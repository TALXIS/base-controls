import React from 'react'
import { App } from '@talxis/frontend'
import { mergeStyleSets } from '@fluentui/react'
import { DeliveryForm } from './DeliveryForm'
import { LanguagePicker } from './LanguagePicker'
import { LANGUAGES } from './languages'
import { OrderList } from './OrderList'

const styles = mergeStyleSets({
    page: { display: 'flex', flexWrap: 'wrap', gap: 16, marginTop: 12 },
    list: { flex: '2 1 520px', minWidth: 0 },
    form: { flex: '1 1 280px', minWidth: 0 },
})

const GridExample = () => {
    const [language, setLanguage] = React.useState(LANGUAGES[1])

    return <>
        <LanguagePicker language={language} onChange={setLanguage} />
        <App userSettings={{ lcid: language.lcid, formatInfoCultureName: language.culture }} labels={{ labels: language.labels }}>
            {/* a control keeps the words it has drawn until it mounts again */}
            <div key={language.key} className={styles.page}>
                <div className={styles.list}><OrderList language={language} /></div>
                <div className={styles.form}><DeliveryForm language={language} /></div>
            </div>
        </App>
    </>
}
