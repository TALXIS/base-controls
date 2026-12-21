import dayjs from 'dayjs'

export interface IForecastDay {
    date: Date
    visitors: number
}

export const STORES = [
    { key: 'krakow', name: 'Kraków', seats: 54 },
    { key: 'ghent', name: 'Ghent', seats: 30 },
    { key: 'bologna', name: 'Bologna', seats: 42 },
]

const WEEK_SHAPE = [0.55, 0.6, 0.7, 0.75, 1.1, 1.45, 1.2]

//stands in for a forecast service that takes a moment to answer
export const fetchForecast = async (storeKey: string): Promise<IForecastDay[]> => {
    await new Promise(resolve => setTimeout(resolve, 1500))
    const store = STORES.find(candidate => candidate.key === storeKey)!
    const monday = dayjs().startOf('week').add(8, 'day')
    return WEEK_SHAPE.map((shape, index) => ({ date: monday.add(index, 'day').toDate(), visitors: Math.round(store.seats * 9 * shape) }))
}
