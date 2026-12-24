import { createRowSelectionModule, DatasetControl, Grid } from '@talxis/frontend'
import { Stack, Text } from '@fluentui/react'
import { drawReadyBar } from './readyBar'
import { StarterChecklist } from './StarterChecklist'
import { loadStarters } from './starters'

const gridModules = [createRowSelectionModule({ mode: 'single' })]

//beside each other, or one under the other on a phone
const LIST_STYLES = { root: { flex: '2 1 340px' } }
const DETAIL_STYLES = { root: { flex: '3 1 340px' } }

export const GridExample = () => <DatasetControl.Root onLoad={loadStarters}>
    <DatasetControl.Body>
        <Stack horizontal wrap tokens={{ childrenGap: 24 }}>
            <Stack.Item styles={LIST_STYLES}>
                <Text variant='large' as='h2'>Starting soon</Text>
                <Grid.ClientSide modules={gridModules} onSetup={drawReadyBar} />
            </Stack.Item>
            <Stack.Item styles={DETAIL_STYLES}>
                <StarterChecklist />
            </Stack.Item>
        </Stack>
    </DatasetControl.Body>
</DatasetControl.Root>
