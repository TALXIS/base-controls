import type { MemoryDataProvider } from '@talxis/frontend/data'
import { createDealsProvider } from './deals'

export * from './deals'

const DATASETS = {
    deals: createDealsProvider,
}

/** The datasets the live examples are handed. */
export type IGridDocsDataset = keyof typeof DATASETS

/** A provider over the named dataset, loaded. */
export const createDocsDataset = (dataset: IGridDocsDataset): MemoryDataProvider => {
    const provider = DATASETS[dataset]()
    provider.refresh()
    return provider
}
