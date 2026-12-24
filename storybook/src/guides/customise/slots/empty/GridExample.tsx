import React from 'react'
import { DatasetControl, Grid, useDatasetControl } from '@talxis/frontend'
import { Icon, Text } from '@fluentui/react'
import { loadRecipes } from './recipes'

//a component, so it may call React hooks
const NothingFound = () => {
    const { quickFind } = useDatasetControl()
    return <>
        <Icon iconName='EatDrink' style={{ fontSize: 56 }} />
        <Text variant='large'>No recipe with “{quickFind.getQuery()}”</Text>
        <Text>Try an ingredient, such as lemon or rice.</Text>
    </>
}

const COMPONENTS: React.ComponentProps<typeof Grid.ClientSide>['components'] = {
    overlays: {
        emptyState: {
            onRenderIcon: () => null,
            onRenderText: () => <NothingFound />,
        },
    },
}

const GridExample = () => <DatasetControl.Root onLoad={loadRecipes} height='360px'>
    <DatasetControl.Header>
        <DatasetControl.Header.Start>
            <DatasetControl.QuickFind />
        </DatasetControl.Header.Start>
    </DatasetControl.Header>
    <DatasetControl.Body>
        <Grid.ClientSide enableOptionSetColors components={COMPONENTS} />
    </DatasetControl.Body>
</DatasetControl.Root>
