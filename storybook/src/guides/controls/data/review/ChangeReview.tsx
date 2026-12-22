import React from 'react'
import { DefaultButton, Icon, IconButton, ITheme, mergeStyleSets, PrimaryButton, Stack, Text } from '@fluentui/react'
import { useDataProviderEvents, useTheme } from '@talxis/frontend'
import { getValueType, IRecord } from '@talxis/frontend/data'

const getStyles = (theme: ITheme) => mergeStyleSets({
    review: {
        padding: 12,
        borderRadius: 4,
        background: theme.palette.neutralLighter,
    },
    was: {
        textDecoration: 'line-through',
    },
    refusal: {
        color: theme.semanticColors.errorText,
    },
})

export const ChangeReview = () => {
    const provider = useDataProviderEvents(['onRecordColumnValueChanged', 'onAfterRecordSaved'])
    const [refusals, setRefusals] = React.useState<{ [recordId: string]: string }>({})
    const theme = useTheme()
    const styles = React.useMemo(() => getStyles(theme), [theme])
    const changed = provider.getRecords().filter(record => record.isDirty())

    const saveAll = async () => {
        const results = await provider.save()
        setRefusals(Object.fromEntries(results.filter(result => !result.success).map(result => [result.recordId, result.errors?.[0].message ?? 'Refused'])))
    }

    const renderChanges = (record: IRecord) => record.getFields().filter(field => field.isDirty()).map(field => {
        const column = field.getColumn()
        const was = provider.getFormatting().format(record.getRawData()[column.name], getValueType(column))
        return <Text key={column.name} block>
            {column.displayName}: <span className={styles.was}>{was}</span> <Icon iconName='Forward' /> <strong>{field.getFormattedValue()}</strong>
        </Text>
    })

    return <Stack className={styles.review} tokens={{ childrenGap: 12 }}>
        <Text variant='mediumPlus'>{changed.length === 0 ? 'No unsaved changes' : `${changed.length} to review`}</Text>
        {changed.map(record => <Stack key={record.getRecordId()} horizontal horizontalAlign='space-between'>
            <Stack.Item>
                <Text block styles={{ root: { fontWeight: 600 } }}>{record.getFormattedValue('name')}</Text>
                {renderChanges(record)}
                {refusals[record.getRecordId()] && <Text block className={styles.refusal}>{refusals[record.getRecordId()]}</Text>}
            </Stack.Item>
            <IconButton iconProps={{ iconName: 'Undo' }} title={`Undo ${record.getFormattedValue('name')}`} onClick={() => record.clearChanges()} />
        </Stack>)}
        <Stack horizontal tokens={{ childrenGap: 8 }}>
            <PrimaryButton text='Save all' disabled={changed.length === 0} onClick={saveAll} />
            <DefaultButton text='Discard all' disabled={changed.length === 0} onClick={() => provider.clearChanges()} />
        </Stack>
    </Stack>
}
