import { createMemoryRecord } from '@talxis/frontend'
import type { IRecord } from '@talxis/frontend/data'
import { createLinesProvider } from './lines'
import { ORDER_COLUMNS, ORDER_METADATA, ordersApi } from './orders'
import type { ILine, IOrder } from './orders'

//names the product, as the message shows above the form
const getErrors = (line: IRecord) => line.getFields()
    .map(field => field.isValid())
    .filter(({ error }) => error)
    .map(({ errorMessage }) => ({ message: `${line.getFormattedValue('product') ?? 'New line'}: ${errorMessage}` }))

/** An order to edit: a record for the form and a provider of its lines, both stored by the record's save. */
export const openOrder = (orderId?: string) => {
    const { lines: storedLines, ...data } = ordersApi.get(orderId)
    const lines = createLinesProvider(storedLines)
    const record = createMemoryRecord({
        columns: ORDER_COLUMNS,
        data,
        metadata: ORDER_METADATA,
        save: async record => {
            const recordId = record.getRecordId()
            const errors = lines.getRecords().flatMap(getErrors)
            if (errors.length > 0) {
                return { recordId, success: false, fields: [], errors }
            }
            await ordersApi.save({ ...record.toRawData() as IOrder, lines: lines.getRecords().map(line => line.toRawData() as ILine) })
            return { recordId, success: true, fields: [] }
        },
    })
    return { record, lines }
}
