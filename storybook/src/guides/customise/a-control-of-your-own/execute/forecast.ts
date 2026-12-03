export interface IForecast {
    visitorsPerDay: number
    busiestDay: string
}

const wait = (milliseconds: number) => new Promise(resolve => setTimeout(resolve, milliseconds))

//stands in for the forecast service and the store's inbox
export const forecastService = {
    isSendingRefused: false,
    fetchForecast: async (): Promise<IForecast> => {
        await wait(800)
        return { visitorsPerDay: 486, busiestDay: 'Saturday' }
    },
    sendToManager: async (manager: string, forecast: IForecast): Promise<string> => {
        await wait(1500)
        if (forecastService.isSendingRefused) {
            throw new Error('The store\'s inbox is full.')
        }
        return `Sent ${forecast.visitorsPerDay} visitors a day to ${manager}.`
    },
}
