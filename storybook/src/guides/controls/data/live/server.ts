import type { IRawRecord } from '@talxis/frontend/data'

//the stops each van drives between
const ROUTES: { [vanId: string]: [number, number][] } = {
    v1: [[48.2360, 16.3310], [48.2230, 16.3520], [48.2100, 16.3440]],
    v2: [[48.1870, 16.3420], [48.1960, 16.3650], [48.1850, 16.3790]],
    v3: [[48.2280, 16.4230], [48.2190, 16.3930], [48.2060, 16.4060]],
    v4: [[48.1880, 16.4180], [48.1980, 16.4010], [48.1900, 16.3930]],
}
const PARCELS: { [vanId: string]: number } = { v1: 42, v2: 18, v3: 27, v4: 9 }
const STEPS = 10

let step = 0

const getMessage = (vanid: string, index: number): IRawRecord => {
    const route = ROUTES[vanid]
    //each van sets off a little later than the one before it
    const driven = Math.max(0, step - index * 2)
    const leg = Math.floor(driven / STEPS)
    const from = route[leg % route.length]
    const to = route[(leg + 1) % route.length]
    //the last steps of a leg are spent at the stop
    const progress = Math.min(1, (driven % STEPS) / (STEPS - 3))
    const isStuck = vanid === 'v3' && leg === 0 && driven > 1 && driven < 9
    return {
        vanid,
        status: isStuck ? 3 : progress === 1 ? 2 : 1,
        parcels: Math.max(0, PARCELS[vanid] - leg * 4 - (progress === 1 ? 4 : 0)),
        lat: from[0] + (to[0] - from[0]) * (isStuck ? 0.25 : progress),
        lng: from[1] + (to[1] - from[1]) * (isStuck ? 0.25 : progress),
    }
}

/** Stands in for a web socket, SignalR or whatever your server pushes with. */
export const listenToVans = (onMessage: (change: IRawRecord) => void) => {
    const timer = setInterval(() => {
        step++
        Object.keys(ROUTES).forEach((vanId, index) => onMessage(getMessage(vanId, index)))
    }, 700)
    return () => clearInterval(timer)
}
