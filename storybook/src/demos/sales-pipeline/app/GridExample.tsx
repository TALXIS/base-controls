import React from 'react'
import { Grid, DatasetControl } from '@talxis/base-controls'
import { dealColumns, deals, DealsProvider, metadata } from './deals'
import { FeatureFrame, IFeatureSwitches, useFeatures } from './features'
import './types'

interface IGridExampleProps {
    /** What the Features panel and its presets have switched on. */
    features: IFeatureSwitches
}

export const GridExample = (props: IGridExampleProps) => {
    //kept across feature changes so grouping and selection stay
    const provider = React.useMemo(() => new DealsProvider({ dataSource: deals, metadata, columns: dealColumns }), [])
    const { modules, frame, ...featureProps } = useFeatures(provider, props.features)

    return <FeatureFrame {...frame}>
        <DatasetControl.Root onLoad={async () => ({ provider })} height='520px'>
            <DatasetControl.Body>
                <Grid.ClientSide
                    //modules are read at mount
                    key={JSON.stringify(props.features)} modules={modules}
                    {...featureProps} />
            </DatasetControl.Body>
        </DatasetControl.Root>
    </FeatureFrame>
}
