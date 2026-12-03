import { CZECH_LABELS, HUNGARIAN_LABELS, POLISH_LABELS, SWEDISH_LABELS } from '@talxis/base-controls'

export interface ILanguage {
    key: string
    text: string
    lcid: number
    culture: string
    labels: { [key: string]: string }
    columnNames: { name: string; manager: string; openingdate: string; seats: string }
}

export const LANGUAGES: ILanguage[] = [
    { key: 'en', text: 'English', lcid: 1033, culture: 'en-GB', labels: {}, columnNames: { name: 'Store', manager: 'Manager', openingdate: 'Opening date', seats: 'Seats' } },
    { key: 'cs', text: 'Čeština', lcid: 1029, culture: 'cs-CZ', labels: CZECH_LABELS, columnNames: { name: 'Prodejna', manager: 'Vedoucí', openingdate: 'Datum otevření', seats: 'Místa' } },
    { key: 'pl', text: 'Polski', lcid: 1045, culture: 'pl-PL', labels: POLISH_LABELS, columnNames: { name: 'Sklep', manager: 'Kierownik', openingdate: 'Data otwarcia', seats: 'Miejsca' } },
    { key: 'hu', text: 'Magyar', lcid: 1038, culture: 'hu-HU', labels: HUNGARIAN_LABELS, columnNames: { name: 'Üzlet', manager: 'Vezető', openingdate: 'Nyitás dátuma', seats: 'Ülőhelyek' } },
    { key: 'sv', text: 'Svenska', lcid: 1053, culture: 'sv-SE', labels: SWEDISH_LABELS, columnNames: { name: 'Butik', manager: 'Chef', openingdate: 'Öppningsdatum', seats: 'Platser' } },
]
