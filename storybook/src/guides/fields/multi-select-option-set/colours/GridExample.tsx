import React from 'react'
import { Icon, Label, Stack, Text, useTheme } from '@fluentui/react'
import { MultiSelectOptionSet, usePcfContext } from '@talxis/base-controls'
import { DIETARY_TAGS } from './tags'

const GridExample = () => {
    const context = usePcfContext()
    const theme = useTheme()
    const [tags, setTags] = React.useState<number[] | null>([1, 3, 4])
    return <Stack tokens={{ childrenGap: 12 }} styles={{ root: {
        maxWidth: 400, margin: 4, padding: 20, borderRadius: 8, boxShadow: theme.effects.elevation8, background: theme.semanticColors.bodyBackground,
    } }}>
        <Stack horizontal verticalAlign='center' tokens={{ childrenGap: 12 }}>
            <Stack horizontalAlign='center' verticalAlign='center' styles={{ root: { width: 48, height: 48, borderRadius: 8, background: theme.palette.themeLighter } }}>
                <Icon iconName='EatDrink' styles={{ root: { fontSize: 22, color: theme.palette.themePrimary } }} />
            </Stack>
            <Stack>
                <Text variant='large' styles={{ root: { fontWeight: 600 } }}>Mango chickpea curry</Text>
                <Text styles={{ root: { color: theme.palette.neutralSecondary } }}>Mains · $14.50</Text>
            </Stack>
        </Stack>
        <Stack>
            <Label>Tags</Label>
            <MultiSelectOptionSet
                context={context}
                parameters={{
                    value: { raw: tags, attributes: { Options: DIETARY_TAGS } },
                    EnableOptionSetColors: { raw: true },
                }}
                onNotifyOutputChanged={outputs => setTags(outputs.value ?? null)} />
        </Stack>
    </Stack>
}
