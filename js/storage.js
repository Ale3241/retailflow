const categories = [
    {
        id: 1,
        name: "Accessories"
    },
    {
        id: 2,
        name: "Electronics"
    }
];

const products = [
    {
        id: 1,
        name: "Keyboard",
        categoryId: 1,
        price: 45.00,
        quantity: 24,
        createdAt: "2026-12-04"
    },
    {
        id: 2,
        name: "Mouse",
        categoryId: 1,
        price: 15.00,
        quantity: 4,
        createdAt: "2026-12-05"
    },
    {
        id: 3,
        name: "Monitor",
        categoryId: 2,
        price: 200.00,
        quantity:  1,
        createdAt: "2026-12-06"
    }
];


export function initializeStorage(){
    const initialData = {
        products,
        categories
    };

    for(const [key, value] of Object.entries(initialData)){
        if(localStorage.getItem(key) === null){
            localStorage.setItem(key, JSON.stringify(value));
        }
    }
}

export function getProducts(){
    return JSON.parse(localStorage.getItem("products")) ?? [];
}

export function getCategories(){
    return JSON.parse(localStorage.getItem("categories")) ?? [];
}