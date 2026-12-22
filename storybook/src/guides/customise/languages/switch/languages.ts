import { CZECH_LABELS, HUNGARIAN_LABELS, POLISH_LABELS, SWEDISH_LABELS } from '@talxis/frontend'

export interface ILanguage {
    key: 'en' | 'cs' | 'pl' | 'hu' | 'sv'
    name: string
    lcid: number
    culture: string
    /** The library's own words, ready made. */
    labels: { [key: string]: string }
    /** The names of your columns, views and statuses. */
    words: {
        order: string; customer: string; status: string; date: string; total: string
        allOrders: string; notDelivered: string; statuses: string[]
        delivery: string; phone: string; day: string; express: string
    }
}

export const LANGUAGES: ILanguage[] = [
    {
        key: 'en', name: 'English', lcid: 1033, culture: 'en-GB', labels: {},
        words: {
            order: 'Order', customer: 'Customer', status: 'Status', date: 'Ordered', total: 'Total',
            allOrders: 'All orders', notDelivered: 'Not delivered', statuses: ['New', 'On its way', 'Delivered'],
            delivery: 'Next delivery', phone: 'Phone', day: 'Day', express: 'Express',
        },
    },
    {
        key: 'cs', name: 'Čeština', lcid: 1029, culture: 'cs-CZ', labels: CZECH_LABELS,
        words: {
            order: 'Objednávka', customer: 'Zákazník', status: 'Stav', date: 'Objednáno', total: 'Celkem',
            allOrders: 'Všechny objednávky', notDelivered: 'Nedoručené', statuses: ['Nová', 'Na cestě', 'Doručeno'],
            delivery: 'Další závoz', phone: 'Telefon', day: 'Den', express: 'Expres',
        },
    },
    {
        key: 'pl', name: 'Polski', lcid: 1045, culture: 'pl-PL', labels: POLISH_LABELS,
        words: {
            order: 'Zamówienie', customer: 'Klient', status: 'Status', date: 'Zamówiono', total: 'Razem',
            allOrders: 'Wszystkie zamówienia', notDelivered: 'Niedostarczone', statuses: ['Nowe', 'W drodze', 'Dostarczone'],
            delivery: 'Następna dostawa', phone: 'Telefon', day: 'Dzień', express: 'Ekspres',
        },
    },
    {
        key: 'hu', name: 'Magyar', lcid: 1038, culture: 'hu-HU', labels: HUNGARIAN_LABELS,
        words: {
            order: 'Rendelés', customer: 'Ügyfél', status: 'Állapot', date: 'Rendelve', total: 'Összesen',
            allOrders: 'Minden rendelés', notDelivered: 'Nincs kézbesítve', statuses: ['Új', 'Úton', 'Kézbesítve'],
            delivery: 'Következő szállítás', phone: 'Telefon', day: 'Nap', express: 'Expressz',
        },
    },
    {
        key: 'sv', name: 'Svenska', lcid: 1053, culture: 'sv-SE', labels: SWEDISH_LABELS,
        words: {
            order: 'Order', customer: 'Kund', status: 'Status', date: 'Beställd', total: 'Summa',
            allOrders: 'Alla ordrar', notDelivered: 'Ej levererade', statuses: ['Ny', 'På väg', 'Levererad'],
            delivery: 'Nästa leverans', phone: 'Telefon', day: 'Dag', express: 'Express',
        },
    },
]
