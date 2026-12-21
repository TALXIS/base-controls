import { GridExample } from '../../../demos/sales-pipeline/app/GridExample'
import FEATURES from '../../../demos/sales-pipeline/features.json'
import type { IFeatureSwitches } from '../../../demos/sales-pipeline/app/features'

//without the AG Grid Enterprise features, so the page needs no licence
const SWITCHES: IFeatureSwitches = { ...FEATURES.values as IFeatureSwitches, cellRangeSelection: false, clipboard: false, grouping: false }

export const GridTile = () => <GridExample features={SWITCHES} />
