import { IGridExampleFile, runGridExampleInFrame } from '../grid/GridLivePreview'
import { SANDBOX_FRAME_LOADED_EVENT } from './sandboxFrame'

declare global {
    interface Window {
        /** Called by the script createSandboxFrameScripts adds after this entry. */
        __runSandboxFiles?: (files: IGridExampleFile[]) => void
    }
}

window.__runSandboxFiles = files => {
    runGridExampleInFrame(files)
    window.frameElement?.dispatchEvent(new Event(SANDBOX_FRAME_LOADED_EVENT, { bubbles: true }))
}
