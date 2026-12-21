import { createPcfHarnessMock, IPcfHarnessMockParameters, IPcfReactEntryMock } from '../../base';
import type { IPcfDatasetScriptParameters } from '../shared/PcfDatasetConfig';
import type { IPcfVirtualDatasetEntryInputs } from './PcfVirtualDatasetEntry';

const HARNESS_WEB_RESOURCE_NAME = 'harness';
const HARNESS_FUNCTION_NAME = 'onLoadConfig';

export interface IPcfVirtualDatasetMockParameters {
    /** Runs as the config script, on every mount. */
    onLoadConfig: (parameters: IPcfDatasetScriptParameters<any, any>) => void;
    /** Laid over the mock's inputs: memory views filling the harness, set by `onLoadConfig`. */
    inputs?: IPcfHarnessMockParameters<IPcfVirtualDatasetEntryInputs>['inputs'];
}

/** A `PcfVirtualDatasetEntry` in the PCF test harness, its views coming from `onLoadConfig`. */
export const createPcfVirtualDatasetMock = (parameters: IPcfVirtualDatasetMockParameters): IPcfReactEntryMock<IPcfVirtualDatasetEntryInputs> => createPcfHarnessMock<IPcfVirtualDatasetEntryInputs>({
    inputs: {
        DataProvider: 'Memory',
        Views: null,
        EntityMetadata: null,
        Translations: null,
        Height: '100%',
        ClientApiWebresourceName: HARNESS_WEB_RESOURCE_NAME,
        ClientApiFunctionName: HARNESS_FUNCTION_NAME,
        ...parameters.inputs,
    },
    functions: { [HARNESS_FUNCTION_NAME]: parameters.onLoadConfig },
});
