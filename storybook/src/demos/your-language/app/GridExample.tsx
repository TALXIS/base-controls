import { CZECH_LABELS, LabelsProvider } from '@talxis/base-controls'
import { StoreOpenings } from './StoreOpenings'

//Czech for every label the controls draw, with one reworded
const LABELS = {
    ...CZECH_LABELS,
    'quickFind.searchPlaceholder': 'Hledat prodejny...',
}

const GridExample = () => <LabelsProvider labels={LABELS}>
    <StoreOpenings />
</LabelsProvider>
