import React from 'react'
import { DocumentCard, DocumentCardDetails, ITheme, mergeStyleSets, Persona, PersonaSize, Stack, Text } from '@fluentui/react'
import { DatasetControl, useDataProviderEvents, useTheme } from '@talxis/base-controls'
import { createEmployeesProvider } from './employees'

const getStyles = (theme: ITheme) => mergeStyleSets({
    cards: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 280px), 1fr))',
        gap: 16,
        padding: '12px 4px',
    },
    card: {
        minWidth: 0,
        maxWidth: 'none',
    },
    meta: {
        color: theme.semanticColors.bodySubtext,
    },
})

const EmployeeCards = () => {
    const provider = useDataProviderEvents(['onNewDataLoaded'])
    const theme = useTheme()
    const styles = React.useMemo(() => getStyles(theme), [theme])
    return <div className={styles.cards}>
        {provider.getRecords().map(employee => <DocumentCard key={employee.getRecordId()} className={styles.card}>
            <DocumentCardDetails>
                <Stack tokens={{ childrenGap: 12, padding: 16 }}>
                    <Persona text={employee.getFormattedValue('name') ?? ''} secondaryText={employee.getFormattedValue('role') ?? ''} size={PersonaSize.size48} />
                    <Text className={styles.meta}>{employee.getFormattedValue('department')}, {employee.getFormattedValue('location')}, {employee.getFormattedValue('holiday')} days off left</Text>
                </Stack>
            </DocumentCardDetails>
        </DocumentCard>)}
    </div>
}

const GridExample = () => <DatasetControl onLoad={async () => ({ provider: createEmployeesProvider(6) })}>
    <DatasetControl.Header>
        <DatasetControl.Header.End>
            <DatasetControl.QuickFind />
        </DatasetControl.Header.End>
    </DatasetControl.Header>
    <DatasetControl.Body>
        <DatasetControl.EmptyState>
            <EmployeeCards />
        </DatasetControl.EmptyState>
    </DatasetControl.Body>
    <DatasetControl.Footer>
        <DatasetControl.Footer.End>
            <DatasetControl.Pagination />
        </DatasetControl.Footer.End>
    </DatasetControl.Footer>
</DatasetControl>
