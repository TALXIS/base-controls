import type { IPcfReactEntryMock } from '../root';
import type { IPcfBindingScriptParameters, IPcfDatasetControlEntryInputs } from '../dataset-control';
import { createPcfHarnessMock, IPcfHarnessMockParameters } from './PcfHarnessMock';

const HARNESS_WEB_RESOURCE_NAME = 'harness';
const HARNESS_FUNCTION_NAME = 'onLoadConfig';

export interface IPcfDatasetControlMockParameters {
    /** Runs as the config script, on every mount. */
    onLoadConfig: (parameters: IPcfBindingScriptParameters<any, any>) => void;
    /** Laid over the mock's inputs: memory views filling the harness, set by `onLoadConfig`. */
    inputs?: IPcfHarnessMockParameters<IPcfDatasetControlEntryInputs>['inputs'];
}

/** A `PcfDatasetControlEntry` in the PCF test harness, its views coming from `onLoadConfig`. */
export const createPcfDatasetControlMock = (parameters: IPcfDatasetControlMockParameters): IPcfReactEntryMock<IPcfDatasetControlEntryInputs> => createPcfHarnessMock<IPcfDatasetControlEntryInputs>({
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
