import React from 'react'
import { Pivot, PivotItem, Text, useTheme } from '@fluentui/react'
import { GridExampleRunner } from '../../grid/GridExampleRunner'
import { LicenceNote } from '../../guides/licence-note'
import { CHAT_APPS } from './chatApps'
import { getChatAppsStyles } from './styles'

/** Apps chats wrote from one request, live beside the request. */
export const ChatApps = () => {
    const theme = useTheme()
    const styles = React.useMemo(() => getChatAppsStyles(theme), [theme])
    const [selectedKey, setSelectedKey] = React.useState(CHAT_APPS[0].key)
    const app = CHAT_APPS.find(candidate => candidate.key === selectedKey)!

    return <div className={styles.root}>
        <Pivot headersOnly selectedKey={selectedKey} onLinkClick={item => setSelectedKey(item!.props.itemKey!)}>
            {CHAT_APPS.map(candidate => <PivotItem key={candidate.key} itemKey={candidate.key} headerText={candidate.title} />)}
        </Pivot>
        <Text className={styles.request}>{app.request}</Text>
        <LicenceNote files={app.files} />
        <GridExampleRunner
            key={app.key}
            seedCode={app.files}
            tabs={['preview', 'code']}
            editorHeight='520px'
            assistant={{ suggestions: app.suggestions, knowledge: app.knowledge }} />
    </div>
}
