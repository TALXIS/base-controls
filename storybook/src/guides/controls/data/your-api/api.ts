import type { IRawRecord } from '@talxis/frontend/data'

const CUSTOMERS = ['Contoso', 'Fabrikam', 'Northwind', 'Litware', 'Tailspin Toys', 'Woodgrove Bank', 'Proseware', 'Alpine Ski House']

const orders: IRawRecord[] = Array.from({ length: 240 }, (_, index) => ({
    orderid: String(1240 - index),
    number: `SO-${1240 - index}`,
    customer: CUSTOMERS[(index * 5) % CUSTOMERS.length],
    status: index < 9 ? 1 : 1 + (index * 7) % 3,
    amount: 120 + (index * 379) % 4900,
}))

export interface IApiRequest {
    id: number
    method: 'GET' | 'PATCH' | 'DELETE'
    path: string
    body?: string
}

const listeners = new Set<(request: IApiRequest) => void>()
let requestCount = 0

export const onRequest = (listener: (request: IApiRequest) => void) => {
    listeners.add(listener)
    return () => {
        listeners.delete(listener)
    }
}

const getPage = (query: URLSearchParams) => {
    const sort = query.get('sort') ?? ''
    const name = sort.replace('-', '')
    const search = (query.get('search') ?? '').toLowerCase()
    const found = orders.filter(order => `${order.number} ${order.customer}`.toLowerCase().includes(search))
    if (sort) {
        const direction = sort.startsWith('-') ? -1 : 1
        found.sort((a, b) => direction * (a[name] > b[name] ? 1 : a[name] < b[name] ? -1 : 0))
    }
    const start = (Number(query.get('page')) - 1) * Number(query.get('size'))
    return { orders: found.slice(start, start + Number(query.get('size'))), total: found.length }
}

//stands in for `fetch` and your server
export const request = async (method: IApiRequest['method'], path: string, body?: object) => {
    listeners.forEach(listener => listener({ id: ++requestCount, method, path, body: body && JSON.stringify(body) }))
    await new Promise(resolve => setTimeout(resolve, 350))
    const url = new URL(path, 'https://api.example')
    const index = orders.findIndex(order => url.pathname === `/orders/${order.orderid}`)
    if (method === 'PATCH') {
        orders[index] = { ...orders[index], ...body }
    }
    if (method === 'DELETE') {
        orders.splice(index, 1)
    }
    return getPage(url.searchParams)
}
