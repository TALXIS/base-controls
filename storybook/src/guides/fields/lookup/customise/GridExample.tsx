import React from 'react'
import { Stack, useTheme } from '@fluentui/react'
import { Form, Lookup, usePcfContext } from '@talxis/base-controls'
import { describeTables, IRecordReference, PRODUCTS, searchProducts } from './products'

const GridExample = () => {
    const context = usePcfContext()
    const theme = useTheme()
    const withProduct = <T extends { key: string | number }>(item: T) => {
        const product = PRODUCTS.find(candidate => candidate.id === item.key)
        return { ...item, secondaryText: product && `${product.sku} · ${context.formatting.formatCurrency(product.price)}`, iconProps: { iconName: product?.icon } }
    }
    const withProducts = async <T extends { key: string | number }>(items: T[] | PromiseLike<T[]>) => (await items).map(withProduct)
    describeTables()
    const [product, setProduct] = React.useState<IRecordReference[]>([{ entityType: 'product', id: 'pr-02', name: 'Wireless headset' }])
    return <Stack styles={{ root: { maxWidth: 420 } }}>
        <Form.Ui.Section label='Quote line'>
            <Form.Ui.Cell label='Product'>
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
        </Form.Ui.Section>
    </Stack>
}
