import React from 'react'
import { FeatureSwitcher, IShowcaseFeatureGroup, IShowcaseFeatureValues, IShowcasePreset } from '../../grid/showcase/FeatureSwitcher'
import type { IDemoRunnerExtras } from '../demo'
import FEATURES from './features.json'

const GROUPS = FEATURES.groups as IShowcaseFeatureGroup[]
const PRESETS = FEATURES.presets as IShowcasePreset[]

/** The features panel above the pipeline, handed to the code as its `features` prop. */
export const useFeatureSwitcher = (): IDemoRunnerExtras => {
    const [values, setValues] = React.useState<IShowcaseFeatureValues>(FEATURES.values)
    return {
        previewProps: { features: values },
        renderAbovePreview: () => <FeatureSwitcher groups={GROUPS} presets={PRESETS} values={values} onChange={setValues} />,
    }
}
