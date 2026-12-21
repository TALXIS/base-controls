import React from 'react'
import { Grid, App, createFilteringModule, createRowSelectionModule, createSortingModule, DatasetControl, usePcfContext } from '@talxis/base-controls'
import { LanguagePicker } from './LanguagePicker'
import { ILanguage, LANGUAGES } from './languages'
import { loadOrders } from './orders'

const Orders = (props: { language: ILanguage }) => {
    //dates and money are written in the culture of the PCF context
    const { formatting } = usePcfContext()

    return <DatasetControl.Root onLoad={() => loadOrders(props.language, formatting)} height='350px'>
        <DatasetControl.Header>
            <DatasetControl.Header.Start>
                <DatasetControl.ViewSwitcher />
            </DatasetControl.Header.Start>
            <DatasetControl.Header.End>
                <DatasetControl.Ribbon />
                <DatasetControl.QuickFind />
            </DatasetControl.Header.End>
        </DatasetControl.Header>
        <DatasetControl.Body>
            <Grid.ClientSide enableOptionSetColors modules={[createRowSelectionModule({ mode: 'multiple' }), createSortingModule(), createFilteringModule()]} />
        </DatasetControl.Body>
        <DatasetControl.Footer>
            <DatasetControl.Footer.Start>
                <DatasetControl.PageSizeSwitcher pageSizes={[5, 10]} />
            </DatasetControl.Footer.Start>
            <DatasetControl.Footer.End>
                <DatasetControl.Pagination />
            </DatasetControl.Footer.End>
        </DatasetControl.Footer>
    </DatasetControl.Root>
}

const GridExample = () => {
    const [language, setLanguage] = React.useState(LANGUAGES[1])

    return <>
        <LanguagePicker language={language} onChange={setLanguage} />
        <App userSettings={{ lcid: language.lcid, formatInfoCultureName: language.culture }} labels={{ labels: language.labels }}>
            {/* a control keeps the words it has drawn until it mounts again */}
            <Orders key={language.key} language={language} />
        </App>
    </>
}
