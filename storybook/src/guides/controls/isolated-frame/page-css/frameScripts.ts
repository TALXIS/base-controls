import { IsolatedFrameScript } from '@talxis/base-controls'

declare const SANDBOX_FRAME_SCRIPTS: IsolatedFrameScript[]

//in your app: [{ src: '/assets/deals-frame.js', type: 'module' }]
export const FRAME_SCRIPTS: IsolatedFrameScript[] = SANDBOX_FRAME_SCRIPTS
