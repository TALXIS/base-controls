import React from 'react'
import { Stack } from '@fluentui/react'
import { Form, Lookup, usePcfContext } from '@talxis/base-controls'
import { describeTables, ISupplier, searchSuppliers, SUPPLIERS } from './suppliers'
import { SupplierDialog } from './SupplierDialog'

interface IOpenForm {
    supplier?: ISupplier
    resolve: (saved: ISupplier[]) => void
}

const GridExample = () => {
    const context = usePcfContext()
    describeTables()
    const [suppliers, setSuppliers] = React.useState<ISupplier[]>(SUPPLIERS.slice(0, 2))
    const [form, setForm] = React.useState<IOpenForm>()
    const navigation = {
        ...context.navigation,
        openForm: (options: { entityId?: string }) => new Promise<{ savedEntityReference: ISupplier[] }>(resolve => setForm({
            supplier: SUPPLIERS.find(supplier => supplier.id === options.entityId),
            resolve: saved => resolve({ savedEntityReference: saved }),
        })),
    }
    const close = (saved: ISupplier[] = []) => {
        form?.resolve(saved)
        setForm(undefined)
    }
    const create = (name: string) => {
        const supplier = { entityType: 'account', id: `s-${Date.now()}`, name, category: 'New supplier' }
        SUPPLIERS.push(supplier)
        close([supplier])
    }
    return <Stack styles={{ root: { maxWidth: 480 } }}>
        <Form.Ui.Section label='Tender: office fit-out'>
            <Form.Ui.Cell label='Invited suppliers'>
                <Lookup
                    context={{ ...context, navigation }}
                    parameters={{
                        value: { raw: suppliers, attributes: { Targets: ['account'], DisplayName: 'suppliers' }, getAllViews: async () => [] },
                        MultipleEnabled: { raw: true },
                    }}
                    onSearch={searchSuppliers}
                    onNotifyOutputChanged={outputs => setSuppliers(outputs.value ?? [])} />
            </Form.Ui.Cell>
        </Form.Ui.Section>
        {form && <SupplierDialog supplier={form.supplier} onSave={create} onClose={() => close()} />}
    </Stack>
}
