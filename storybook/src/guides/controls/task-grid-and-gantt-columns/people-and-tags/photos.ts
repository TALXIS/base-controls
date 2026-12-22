interface ILook {
    backdrop: string
    skin: string
    hair: string
    shirt: string
    hasLongHair?: boolean
}

//stands in for the address of a photo on your server
const drawPhoto = (look: ILook) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48">
    <rect width="48" height="48" fill="${look.backdrop}"/>
    ${look.hasLongHair ? `<path d="M12 42V21a12 12 0 0 1 24 0v21z" fill="${look.hair}"/>` : ''}
    <path d="M7 48a17 13 0 0 1 34 0z" fill="${look.shirt}"/>
    <rect x="20" y="27" width="8" height="11" rx="4" fill="${look.skin}"/>
    <circle cx="24" cy="21" r="9.5" fill="${look.skin}"/>
    <path d="M13.5 22a10.5 11.5 0 0 1 21 0c-3-1-6-3-7-6-3 4-8 5-14 6z" fill="${look.hair}"/>
</svg>`)}`

export const PHOTOS = {
    alba: drawPhoto({ backdrop: '#f6d6c9', skin: '#e0a080', hair: '#4a2c1d', shirt: '#b5493b', hasLongHair: true }),
    finn: drawPhoto({ backdrop: '#cfe4f5', skin: '#f3c9a8', hair: '#c98a3c', shirt: '#2d6a9f' }),
    mei: drawPhoto({ backdrop: '#fbe3a6', skin: '#f0c7a0', hair: '#1f1a1a', shirt: '#5b7a3a', hasLongHair: true }),
    omar: drawPhoto({ backdrop: '#d3e8d6', skin: '#a86f48', hair: '#231712', shirt: '#e2ab3a' }),
    sofia: drawPhoto({ backdrop: '#e4d7f0', skin: '#f0c0a0', hair: '#8c3b21', shirt: '#6b4c9a', hasLongHair: true }),
}
