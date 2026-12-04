import React from 'react'
import { Icon, Label, Stack, Text, useTheme } from '@fluentui/react'
import { Lookup, usePcfContext } from '@talxis/base-controls'
import { describeTables, ISupplier, searchSuppliers, SUPPLIERS } from './suppliers'
import { SupplierDialog } from './SupplierDialog'

interface IOpenForm {
    supplier?: ISupplier
    resolve: (saved: ISupplier[]) => void
}

const GridExample = () => {
    const context = usePcfContext()
    const theme = useTheme()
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
    return <Stack tokens={{ childrenGap: 12 }} styles={{ root: {
        maxWidth: 480, margin: 4, padding: 20, borderRadius: 8, boxShadow: theme.effects.elevation8, background: theme.semanticColors.bodyBackground,
    } }}>
        <Stack horizontal verticalAlign='center' tokens={{ childrenGap: 8 }}>
            <Icon iconName='DeliveryTruck' styles={{ root: { fontSize: 20, color: theme.palette.themePrimary } }} />
            <Text variant='xLarge'>Tender: office fit-out</Text>
        </Stack>
        <Stack>
            <Label>Invited suppliers</Label>
            <Lookup
                context={{ ...context, navigation }}
                parameters={{
                    value: { raw: suppliers, attributes: { Targets: ['account'], DisplayName: 'suppliers' }, getAllViews: async () => [] },
                    MultipleEnabled: { raw: true },
                }}
                onSearch={searchSuppliers}
                onNotifyOutputChanged={outputs => setSuppliers(outputs.value ?? [])} />
        </Stack>
        {form && <SupplierDialog supplier={form.supplier} onSave={create} onClose={() => close()} />}
    </Stack>
}
