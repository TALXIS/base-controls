import { defineLabels, translateLabels } from '@talxis/frontend'

/** The texts of your own component, English first. */
export const BASKET_LABELS = defineLabels({
    'basket.title': 'Your basket',
    'basket.count': '{{ count }} {% if count == 1 %}coffee{% else %}coffees{% endif %}',
    'basket.add': 'Add a coffee',
    'basket.remove': 'Take one out',
    'basket.total': 'You pay {{ total }}.',
})

//a wrong key does not compile, and a missing one stays English
const POLISH = translateLabels(BASKET_LABELS, {
    'basket.title': 'Twój koszyk',
    'basket.count': '{{ count }} {% if count == 1 %}kawa{% elsif count > 1 and count < 5 %}kawy{% else %}kaw{% endif %}',
    'basket.add': 'Dodaj kawę',
    'basket.remove': 'Odejmij jedną',
    'basket.total': 'Do zapłaty: {{ total }}.',
})

const FRENCH = translateLabels(BASKET_LABELS, {
    'basket.title': 'Votre panier',
    'basket.count': '{{ count }} {% if count < 2 %}café{% else %}cafés{% endif %}',
    'basket.add': 'Ajouter un café',
    'basket.remove': 'En retirer un',
    'basket.total': 'Vous payez {{ total }}.',
})

export const LANGUAGES = [
    { key: 'en', name: 'English', lcid: 1033, culture: 'en-GB', labels: {} },
    { key: 'pl', name: 'Polski', lcid: 1045, culture: 'pl-PL', labels: POLISH },
    { key: 'fr', name: 'Français', lcid: 1036, culture: 'fr-FR', labels: FRENCH },
]
