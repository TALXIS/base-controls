import { createFilteringModule, createSortingModule } from '@talxis/frontend'
import type { IFeature } from './features'

export const READ_ONLY_LIST: { [feature: string]: IFeature } = {
    sorting: () => ({ modules: [createSortingModule()] }),
    filtering: () => ({ modules: [createFilteringModule()] }),
    optionSetColors: () => ({ enableOptionSetColors: true }),
    zebra: () => ({ enableZebra: true }),
}
