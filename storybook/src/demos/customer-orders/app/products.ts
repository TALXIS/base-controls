/** What Northwind sells: the price of one, and how many are in the warehouse. */
export const PRODUCTS = [
    { id: 1, name: 'Standing desk', price: 420, stock: 40 },
    { id: 2, name: 'Office chair', price: 185, stock: 24 },
    { id: 3, name: 'Monitor arm', price: 79, stock: 60 },
    { id: 4, name: 'Desk lamp', price: 45, stock: 75 },
    { id: 5, name: 'Whiteboard', price: 130, stock: 9 },
    { id: 6, name: 'Drawer unit', price: 160, stock: 32 },
    { id: 7, name: 'Meeting table', price: 980, stock: 3 },
]

export const getProduct = (id: unknown) => PRODUCTS.find(product => product.id === Number(id))
