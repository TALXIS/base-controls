import React from 'react'
import { useTheme } from '@fluentui/react'
import { Decimal, Form, Lookup, usePcfContext } from '@talxis/frontend'
import { IRecordReference, PRODUCTS, searchProducts } from './products'

const GridExample = () => {
    const context = usePcfContext()
    const readOnlyContext = { ...context, mode: { ...context.mode, isControlDisabled: true } }
    const theme = useTheme()
    const withProduct = <T extends { key: string | number }>(item: T) => {
        const product = PRODUCTS.find(candidate => candidate.id === item.key)
        return { ...item, secondaryText: product && `${product.sku} · ${context.formatting.formatCurrency(product.price)}`, iconProps: { iconName: product?.icon } }
    }
    const withProducts = async <T extends { key: string | number }>(items: T[] | PromiseLike<T[]>) => (await items).map(withProduct)
    const [product, setProduct] = React.useState<IRecordReference[]>([{ entityType: 'product', id: 'pr-02', name: 'Wireless headset' }])
    const [quantity, setQuantity] = React.useState<number | null>(5)
    const price = (PRODUCTS.find(candidate => candidate.id === product[0]?.id)?.price ?? 0) * (quantity ?? 0)
    return <Form.Ui.Section label='Quote line' cellLabelPosition='Top'>
        <Form.Ui.Cell id='product' label='Product'>
            <Lookup
                context={context}
                parameters={{
                    value: { raw: product, attributes: { Targets: ['product'], DisplayName: 'the catalogue' }, getAllViews: async () => [] },
                    IsInlineNewEnabled: { raw: false },
                    EnableNavigation: { raw: false },
                }}
                onSearch={searchProducts}
                onNotifyOutputChanged={outputs => setProduct(outputs.value ?? [])}
                onOverrideComponentProps={props => ({
                    ...props,
                    onResolveSuggestions: (filter, selected) => withProducts(props.onResolveSuggestions(filter, selected)),
                    onEmptyResolveSuggestions: selected => withProducts(props.onEmptyResolveSuggestions?.(selected) ?? []),
                    selectedItems: props.selectedItems?.map(item => ({ ...withProduct(item), itemBackgroundColor: theme.palette.themeLighter })),
                })} />
        </Form.Ui.Cell>
        <Form.Ui.Cell id='quantity' label='Quantity'>
            <Decimal
                context={context}
                parameters={{ value: { raw: quantity, type: 'Whole.None' }, EnableSpinButton: { raw: true } }}
                onNotifyOutputChanged={outputs => setQuantity(outputs.value ?? null)} />
        </Form.Ui.Cell>
        <Form.Ui.Cell id='price' label='Price'>
            <Decimal
                context={readOnlyContext}
                parameters={{ value: { raw: price, type: 'Currency', formatted: context.formatting.formatCurrency(price) } }} />
        </Form.Ui.Cell>
    </Form.Ui.Section>
}
