const categories = [
  {
    id: 1,
    name: "Accessories"
  },
  {
    id: 2,
    name: "Electronics"
  },
  {
    id: 3,
    name: "Office Furniture"
  },
  {
    id: 4,
    name: "Networking"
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
    quantity: 0,
    createdAt: "2026-12-06"
  },
  {
    id: 4,
    name: "USB-C Hub",
    categoryId: 1,
    price: 35.50,
    quantity: 18,
    createdAt: "2026-12-01"
  },
  {
    id: 5,
    name: "Ergonomic Chair",
    categoryId: 3,
    price: 289.99,
    quantity: 3,
    createdAt: "2026-12-02"
  },
  {
    id: 6,
    name: "Webcam",
    categoryId: 2,
    price: 65.00,
    quantity: 12,
    createdAt: "2026-12-03"
  },
  {
    id: 7,
    name: "Wi-Fi 6 Router",
    categoryId: 4,
    price: 129.00,
    quantity: 0,
    createdAt: "2026-11-28"
  },
  {
    id: 8,
    name: "Standing Desk",
    categoryId: 3,
    price: 450.00,
    quantity: 7,
    createdAt: "2026-11-29"
  },
  {
    id: 9,
    name: "External SSD",
    categoryId: 2,
    price: 110.00,
    quantity: 2,
    createdAt: "2026-11-30"
  },
  {
    id: 10,
    name: "Ethernet Switch",
    categoryId: 4,
    price: 39.99,
    quantity: 40,
    createdAt: "2026-12-07"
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