/** What the portal page's own script keeps on its window. */
export interface IPortal {
    user: string
}

type IPortalWindow = Window & { portal?: IPortal }

export const getPortal = (target: Window): IPortal | undefined => (target as IPortalWindow).portal

export const signIn = (user: string): string => {
    (window as IPortalWindow).portal = { user }
    return user
}
