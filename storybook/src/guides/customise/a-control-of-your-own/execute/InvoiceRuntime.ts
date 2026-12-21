import { Runtime } from '@talxis/base-controls'
import { financeService, IInvoice } from './invoice'

export class InvoiceRuntime extends Runtime {
    private _invoice?: IInvoice
    private _isApproved = false

    public getInvoice(): IInvoice {
        return this._invoice!
    }

    public isApproved(): boolean {
        return this._isApproved
    }

    public async approve(): Promise<void> {
        const confirmation = await this.execute(() => financeService.approve(this.getInvoice().number), {
            loading: { message: 'Approving…' },
            error: { title: 'The invoice was not approved.', rethrow: false },
        })
        if (confirmation) {
            this._isApproved = true
            this.notifications.remove('due')
            this.notifications.add({ id: 'approved', text: confirmation, level: 'SUCCESS' })
        }
    }

    protected async onInit(): Promise<void> {
        this._invoice = await financeService.fetchInvoice()
    }

    protected onDestroy(): void { }
}
