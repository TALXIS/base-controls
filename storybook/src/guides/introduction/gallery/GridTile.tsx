import { GridExample } from '../../../demos/sales-pipeline/app/GridExample'
import FEATURES from '../../../demos/sales-pipeline/features.json'

//without the AG Grid Enterprise features, so the page needs no licence
const SWITCHES = { ...FEATURES.values, cellSelection: false, clipboard: false, grouping: false }

export const GridTile = () => <GridExample features={SWITCHES} />
