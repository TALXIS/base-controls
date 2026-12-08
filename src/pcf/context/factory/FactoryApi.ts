import { notImplemented } from "./utils";

export class FactoryApi implements ComponentFramework.Factory {
    public getPopupService(): ComponentFramework.FactoryApi.Popup.PopupService {
        return notImplemented("factory.getPopupService");
    }

    public requestRender(): void {}
}
