import { IDataProvider } from '@talxis/client-libraries'

/** Downloads the records the provider holds, as the user sees them, in a CSV file. */
export const exportCsv = (provider: IDataProvider, fileName: string) => {
    const columns = provider.getColumns().filter(column => !column.isHidden)
    const rows = [
        columns.map(column => column.displayName),
        ...provider.getRecords().map(record => columns.map(column => record.getFormattedValue(column.name) ?? '')),
    ]
    const csv = rows.map(row => row.map(cell => `"${String(cell).replace(/"/g, '""')}"`).join(',')).join('\n')
    const link = document.createElement('a')
    link.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }))
    link.download = fileName
    link.click()
}
