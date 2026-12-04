import React from 'react'
import { ClientSideGrid, createFilteringModule, createRowSelectionModule, createSortingModule, DatasetControl, LabelsProvider, PcfContextProvider, usePcfContext } from '@talxis/base-controls'
import { LanguagePicker } from './LanguagePicker'
import { ILanguage, LANGUAGES } from './languages'
import { loadOrders } from './orders'

const Orders = (props: { language: ILanguage }) => {
    //dates and money are written in the culture of the PCF context
    const { formatting } = usePcfContext()

    return <DatasetControl onLoad={() => loadOrders(props.language, formatting)} height='380px'>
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
            <ClientSideGrid enableOptionSetColors modules={[createRowSelectionModule({ mode: 'multiple' }), createSortingModule(), createFilteringModule()]} />
        </DatasetControl.Body>
        <DatasetControl.Footer>
            <DatasetControl.Footer.Start>
                <DatasetControl.PageSizeSwitcher pageSizes={[5, 10]} />
            </DatasetControl.Footer.Start>
            <DatasetControl.Footer.End>
                <DatasetControl.Pagination />
            </DatasetControl.Footer.End>
        </DatasetControl.Footer>
    </DatasetControl>
}

const GridExample = () => {
    const [language, setLanguage] = React.useState(LANGUAGES[1])

    return <>
        <LanguagePicker language={language} onChange={setLanguage} />
        <PcfContextProvider userSettings={{ lcid: language.lcid, formatInfoCultureName: language.culture }}>
            <LabelsProvider labels={language.labels}>
                {/* a control keeps the words it has drawn until it mounts again */}
                <Orders key={language.key} language={language} />
            </LabelsProvider>
        </PcfContextProvider>
    </>
}
