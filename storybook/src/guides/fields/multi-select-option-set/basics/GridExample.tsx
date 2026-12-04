import React from 'react'
import { Label, Persona, PersonaSize, Stack, useTheme } from '@fluentui/react'
import { MultiSelectOptionSet, usePcfContext } from '@talxis/base-controls'
import { LANGUAGES } from './languages'

const GridExample = () => {
    const context = usePcfContext()
    const theme = useTheme()
    const [languages, setLanguages] = React.useState<number[] | null>([1, 2])
    return <Stack tokens={{ childrenGap: 12 }} styles={{ root: {
        maxWidth: 380, margin: 4, padding: 20, borderRadius: 8, boxShadow: theme.effects.elevation8, background: theme.semanticColors.bodyBackground,
    } }}>
        <Persona text='Sofia Rossi' secondaryText={`Support agent · speaks ${languages?.length ?? 0} languages`} size={PersonaSize.size48} />
        <Stack>
            <Label>Languages</Label>
            <MultiSelectOptionSet
                context={context}
                parameters={{ value: { raw: languages, attributes: { Options: LANGUAGES } } }}
                onNotifyOutputChanged={outputs => setLanguages(outputs.value ?? null)} />
        </Stack>
    </Stack>
}
