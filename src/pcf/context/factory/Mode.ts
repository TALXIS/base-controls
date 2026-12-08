export class Mode implements ComponentFramework.Mode {
    public allocatedHeight: number = -1;
    public allocatedWidth: number = -1;
    public isControlDisabled: boolean = false;
    public isVisible: boolean = true;
    public label: string = "";

    private _controlState: ComponentFramework.Dictionary = {};
    private _isFullScreen: boolean = false;
    private _trackContainerResize: boolean = false;

    public setControlState(state: ComponentFramework.Dictionary): boolean {
        this._controlState = state;
        return true;
    }

    public setFullScreen(value: boolean): void {
        this._isFullScreen = value;
    }

    public trackContainerResize(value: boolean): void {
        this._trackContainerResize = value;
    }
}
