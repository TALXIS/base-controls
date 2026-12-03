export interface IForecast {
    visitorsPerDay: number
    busiestDay: string
}

export const STORES = [
    { storeid: 'krakow', name: 'Kraków Kazimierz', seats: 54 },
    { storeid: 'ghent', name: 'Ghent Korenmarkt', seats: 30 },
    { storeid: 'bologna', name: 'Bologna Santo Stefano', seats: 42 },
]

const BUSIEST_DAYS = ['Friday', 'Saturday', 'Sunday']

//stands in for a forecast service that takes a moment to answer
export const fetchForecast = async (storeId: string): Promise<IForecast> => {
    await new Promise(resolve => setTimeout(resolve, 1200))
    const index = STORES.findIndex(store => store.storeid === storeId)
    return { visitorsPerDay: STORES[index].seats * 9, busiestDay: BUSIEST_DAYS[index % BUSIEST_DAYS.length] }
}
