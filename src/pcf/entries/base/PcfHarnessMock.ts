import { installXrm } from '@pcf';
import type { IPcfReactEntryMock } from './PcfReactEntry';

type PcfHarnessFunction = (...parameters: any[]) => unknown;

export interface IPcfHarnessMockParameters<TInputs> {
    /** Written onto `context.parameters[name].raw` on every `updateView`. */
    inputs?: { [Name in keyof TInputs]?: unknown };
    /** What `Xrm.Utility.executeFunction` calls by function name. */
    functions?: Record<string, PcfHarnessFunction>;
}

/** Stands in for Power Apps in the PCF test harness and does nothing on a page that has `Xrm`. */
export const createPcfHarnessMock = <TInputs,>(parameters: IPcfHarnessMockParameters<TInputs>): IPcfReactEntryMock<TInputs> => {
    let isActive = false;
    let harnessContainer: HTMLDivElement | undefined;
    return {
        onInit: (context, container) => {
            isActive = !window.Xrm;
            if (!isActive) {
                return;
            }
            harnessContainer = container;
            const utility = installXrm({ lcid: context.userSettings.languageId }).Utility as Xrm.Utility & { executeFunction?: unknown };
            //the harness is a page of its own, never a record form
            utility.getPageContext = (): Xrm.PageContext => ({ input: { pageType: 'entitylist', entityName: '' } });
            utility.executeFunction = async (_webResourceName: string, functionName: string, functionParameters: unknown[] = []) => {
                const harnessFunction = parameters.functions?.[functionName];
                if (!harnessFunction) {
                    throw new Error(`The harness mock has no function "${functionName}".`);
                }
                return await harnessFunction(...functionParameters);
            };
            container.style.textAlign = 'left';
        },
        onUpdateView: context => {
            if (!isActive) {
                return;
            }
            //the harness hands every updateView a fresh set, with "val" in every text input
            const contextParameters = context.parameters as Record<string, { raw: unknown } | undefined>;
            for (const [name, value] of Object.entries(parameters.inputs ?? {})) {
                const input = contextParameters[name];
                if (input) {
                    input.raw = value;
                }
            }
            stretchHarnessWrappers(harnessContainer!);
        },
    };
};

//the harness wraps the control in blocks with no height, which a 100% height cannot fill
const stretchHarnessWrappers = (container: HTMLDivElement): void => {
    const harnessContainer = container.closest<HTMLElement>('.control-container');
    if (!harnessContainer) {
        return;
    }
    //down to the window's bottom, unless the harness's container height input is set
    if (!harnessContainer.style.height || harnessContainer.style.height.includes('100vh')) {
        const top = harnessContainer.getBoundingClientRect().top + window.scrollY;
        harnessContainer.style.height = `calc(100vh - ${Math.round(top) + 16}px)`;
    }
    for (let element = container.parentElement; element; element = element.parentElement) {
        element.style.display = 'flex';
        element.style.flexDirection = 'column';
        if (element === harnessContainer) {
            break;
        }
        element.style.flexGrow = '1';
    }
};
