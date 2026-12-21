import type { ICommand } from '@talxis/client-libraries';
import type { IPcfBoundDatasetHost } from '../PcfBoundDatasetHost';

/** A bound dataset PCF in the Portal, which loads the view on its own dataset control. */
export class PortalDatasetPlatform {
    public readonly kind = 'portal';
    public readonly host: IPcfBoundDatasetHost;

    constructor(host: IPcfBoundDatasetHost) {
        this.host = host;
    }

    public updateView(): void {}

    public destroy(): void {}

    public async getRecordCommands(recordIds: string[], commandButtonIds: string[]): Promise<ICommand[]> {
        return await this.host.getRecordCommands(recordIds, commandButtonIds);
    }

    public getHeight(): string | undefined {
        return undefined;
    }

    public isUnavailable(): boolean {
        return false;
    }
}
