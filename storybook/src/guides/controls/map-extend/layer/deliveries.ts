export interface IDelivery {
    id: string
    customer: string
    total: number
    lat: number
    lng: number
}

export const DELIVERIES: IDelivery[] = [
    { id: 'D-2081', customer: 'Ancoats Bakehouse', total: 186, lat: 53.4851, lng: -2.2260 },
    { id: 'D-2082', customer: 'Salford Quays Office', total: 342, lat: 53.4720, lng: -2.2950 },
    { id: 'D-2083', customer: 'Didsbury Deli', total: 74, lat: 53.4170, lng: -2.2310 },
    { id: 'D-2084', customer: 'Stockport Library', total: 129, lat: 53.4080, lng: -2.1580 },
    { id: 'D-2085', customer: 'Headingley Café', total: 98, lat: 53.8190, lng: -1.5780 },
    { id: 'D-2086', customer: 'Roundhay Primary', total: 254, lat: 53.8350, lng: -1.4990 },
    { id: 'D-2087', customer: 'Kirkstall Brewery', total: 410, lat: 53.8160, lng: -1.6010 },
    { id: 'D-2088', customer: 'Albert Dock Studio', total: 63, lat: 53.4000, lng: -2.9920 },
    { id: 'D-2089', customer: 'Anfield Gym', total: 157, lat: 53.4310, lng: -2.9610 },
    { id: 'D-2090', customer: 'Bootle Town Hall', total: 221, lat: 53.4460, lng: -2.9910 },
    { id: 'D-2091', customer: 'Kelham Island Works', total: 132, lat: 53.3900, lng: -1.4700 },
    { id: 'D-2092', customer: 'Ecclesall Florist', total: 47, lat: 53.3660, lng: -1.5010 },
]
