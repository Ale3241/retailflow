export const LOW_STOCK_THRESHOLD = 5;

export function getProductStatus(quantity){
    if(quantity === 0){
        return "Out of stock";
    }
    if(quantity < LOW_STOCK_THRESHOLD){
        return "Low stock";
    }
    return "In stock";
}

