export interface IForecast {
    visitorsPerDay: number
    busiestDay: string
}

//stands in for a forecast service that is sometimes down
export const forecastService = {
    isDown: false,
    fetchForecast: async (storeId: string): Promise<IForecast> => {
        await new Promise(resolve => setTimeout(resolve, 1000))
        if (forecastService.isDown) {
            throw new Error(`The forecast service did not answer for ${storeId}.`)
        }
        return { visitorsPerDay: 486, busiestDay: 'Saturday' }
    },
}
