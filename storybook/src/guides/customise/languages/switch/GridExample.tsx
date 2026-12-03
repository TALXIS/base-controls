import React from 'react'
import { ClientSideGrid, createSortingModule, DatasetControl, LabelsProvider, PcfContextProvider, usePcfContext } from '@talxis/base-controls'
import { ChoiceGroup } from '@fluentui/react'
import { ILanguage, LANGUAGES } from './languages'
import { loadStores } from './stores'

const Stores = (props: { language: ILanguage }) => {
    const { formatting } = usePcfContext()

    return <DatasetControl onLoad={() => loadStores(props.language, formatting)} height='305px'>
        <DatasetControl.Header>
            <DatasetControl.Header.End>
                <DatasetControl.Ribbon />
                <DatasetControl.QuickFind />
            </DatasetControl.Header.End>
        </DatasetControl.Header>
        <DatasetControl.Body>
            <ClientSideGrid modules={[createSortingModule()]} />
        </DatasetControl.Body>
        <DatasetControl.Footer>
            <DatasetControl.Footer.Start>
                <DatasetControl.PageSizeSwitcher pageSizes={[4, 10]} />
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
        <ChoiceGroup
            selectedKey={language.key}
            options={LANGUAGES.map(option => ({ key: option.key, text: option.text }))}
            onChange={(_, option) => setLanguage(LANGUAGES.find(candidate => candidate.key === option?.key)!)}
            styles={{ flexContainer: { display: 'flex', flexWrap: 'wrap', gap: 16 } }} />
        <PcfContextProvider userSettings={{ lcid: language.lcid, formatInfoCultureName: language.culture }}>
            <LabelsProvider labels={language.labels}>
                {/* what a control has drawn keeps its words until it is drawn again */}
                <Stores key={language.key} language={language} />
            </LabelsProvider>
        </PcfContextProvider>
    </>
}
