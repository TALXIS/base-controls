import React from 'react'
import { ITheme, mergeStyleSets, Stack, Text } from '@fluentui/react'
import { useTheme } from '@talxis/frontend'
import { IApiRequest, onRequest } from './api'

const getStyles = (theme: ITheme) => mergeStyleSets({
    log: {
        minHeight: 200,
        maxHeight: 380,
        overflowY: 'auto',
        padding: 12,
        borderRadius: 4,
        background: theme.palette.neutralLighter,
    },
    line: {
        fontFamily: 'Consolas, Menlo, monospace',
        overflowWrap: 'anywhere',
        ':first-child': {
            color: theme.palette.themePrimary,
            fontWeight: 600,
        },
    },
})

export const RequestLog = () => {
    const [requests, setRequests] = React.useState<IApiRequest[]>([])
    const theme = useTheme()
    const styles = React.useMemo(() => getStyles(theme), [theme])

    React.useEffect(() => onRequest(request => setRequests(current => [request, ...current])), [])

    return <Stack className={styles.log} tokens={{ childrenGap: 8 }}>
        <Text variant='mediumPlus'>Requests to your API, newest first</Text>
        <div>
            {requests.map(({ id, method, path, body }) => <Text key={id} block className={styles.line}>{method} {path} {body}</Text>)}
        </div>
    </Stack>
}
