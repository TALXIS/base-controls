import React from 'react'
import { Label, Stack, Text, useTheme } from '@fluentui/react'
import { Lookup, usePcfContext } from '@talxis/base-controls'
import { describeTables, IRecordReference, PRODUCTS, searchProducts } from './products'

const withProduct = <T extends { key: string | number }>(item: T) => {
    const product = PRODUCTS.find(candidate => candidate.id === item.key)
    return { ...item, secondaryText: product && `${product.sku} · ${product.price}`, iconProps: { iconName: product?.icon } }
}

const withProducts = async <T extends { key: string | number }>(items: T[] | PromiseLike<T[]>) => (await items).map(withProduct)

const GridExample = () => {
    const context = usePcfContext()
    const theme = useTheme()
    describeTables()
    const [product, setProduct] = React.useState<IRecordReference[]>([{ entityType: 'product', id: 'pr-02', name: 'Wireless headset' }])
    return <Stack tokens={{ childrenGap: 12 }} styles={{ root: {
        maxWidth: 400, margin: 4, padding: 20, borderRadius: 8, boxShadow: theme.effects.elevation8, background: theme.semanticColors.bodyBackground,
    } }}>
        <Text variant='xLarge'>Quote line</Text>
        <Stack>
            <Label>Product</Label>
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
        </Stack>
    </Stack>
}
