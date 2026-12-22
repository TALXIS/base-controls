import React from 'react'
import { ChoiceGroup, css, ITheme, mergeStyleSets, Stack, Text } from '@fluentui/react'
import { useDataProviderEvents, useTheme } from '@talxis/frontend'
import { IRecord } from '@talxis/frontend/data'
import { getColumns, GROUPINGS } from './deals'

const getStyles = (theme: ITheme) => mergeStyleSets({
    bar: {
        display: 'grid',
        gridTemplateColumns: '110px minmax(0, 1fr) 80px',
        alignItems: 'center',
        gap: 12,
        width: '100%',
        padding: '6px 0',
        border: 0,
        background: 'none',
        color: 'inherit',
        font: 'inherit',
        textAlign: 'left',
        cursor: 'pointer',
        ':hover $fill': {
            background: theme.palette.themeDark,
        },
    },
    fill: {
        height: 28,
        borderRadius: 4,
        background: theme.palette.themePrimary,
        transition: 'width 300ms',
    },
    opened: {
        background: theme.palette.themeDarker,
    },
    value: {
        textAlign: 'right',
    },
})

const getSum = (group: IRecord) => Number(group.getValue('value_sum'))

export const SalesDashboard = () => {
    const provider = useDataProviderEvents(['onNewDataLoaded'])
    const theme = useTheme()
    const styles = React.useMemo(() => getStyles(theme), [theme])
    const [groupBy, setGroupBy] = React.useState('region')
    const [opened, setOpened] = React.useState<{ name: string; deals: IRecord[] }>()
    //one record for each group
    const groups = [...provider.getRecords()].sort((a, b) => getSum(b) - getSum(a))
    const getName = (group: IRecord) => group.getFormattedValue(`${groupBy}_group`) ?? ''

    const regroup = async (columnName: string) => {
        provider.setColumns(getColumns(columnName))
        await provider.refresh()
        setGroupBy(columnName)
        setOpened(undefined)
    }

    const open = async (group: IRecord) => {
        const deals = await provider.createGroupedRecordDataProvider(group).refresh()
        setOpened({ name: getName(group), deals })
    }

    return <Stack tokens={{ childrenGap: 16 }}>
        <ChoiceGroup label='Sales by' selectedKey={groupBy} options={GROUPINGS} onChange={(_, option) => option && regroup(option.key)} styles={{ flexContainer: { display: 'flex', flexWrap: 'wrap', gap: 16 } }} />
        <Stack horizontal wrap tokens={{ childrenGap: 32 }}>
            <Stack.Item grow={3} styles={{ root: { flexBasis: 320, minWidth: 0 } }}>
                {groups.map(group => <button key={group.getRecordId()} type='button' className={styles.bar} onClick={() => open(group)}>
                    <Text>{getName(group)}</Text>
                    <div className={css(styles.fill, getName(group) === opened?.name && styles.opened)} style={{ width: `${100 * getSum(group) / getSum(groups[0])}%` }} />
                    <Text className={styles.value}>{group.getFormattedValue('value_sum')}</Text>
                </button>)}
            </Stack.Item>
            <Stack.Item grow={2} styles={{ root: { flexBasis: 260, minWidth: 0 } }}>
                <Text block variant='mediumPlus' styles={{ root: { padding: '8px 0' } }}>{opened ? `${opened.name}: the 5 biggest of ${opened.deals.length} deals` : 'Pick a bar to see its biggest deals'}</Text>
                {opened?.deals.slice(0, 5).map(deal => <Stack key={deal.getRecordId()} horizontal horizontalAlign='space-between' styles={{ root: { padding: '4px 0' } }}>
                    <Text>{deal.getFormattedValue('customer')}</Text>
                    <Text>{deal.getFormattedValue('value')}</Text>
                </Stack>)}
            </Stack.Item>
        </Stack>
    </Stack>
}
