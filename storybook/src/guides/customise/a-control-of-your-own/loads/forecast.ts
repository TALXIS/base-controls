export interface IForecastDay {
    day: string
    visitors: number
}

export const STORES = [
    { key: 'krakow', name: 'Kraków', seats: 54 },
    { key: 'ghent', name: 'Ghent', seats: 30 },
    { key: 'bologna', name: 'Bologna', seats: 42 },
]

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const WEEK_SHAPE = [0.55, 0.6, 0.7, 0.75, 1.1, 1.45, 1.2]

//stands in for a forecast service that takes a moment to answer
export const fetchForecast = async (storeKey: string): Promise<IForecastDay[]> => {
    await new Promise(resolve => setTimeout(resolve, 1500))
    const store = STORES.find(candidate => candidate.key === storeKey)!
    return DAYS.map((day, index) => ({ day, visitors: Math.round(store.seats * 9 * WEEK_SHAPE[index]) }))
}
