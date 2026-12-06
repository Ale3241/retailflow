import {getProducts, getCategories, initializeStorage} from '../storage.js';
import { formatCurrency } from '../utils/formatters.js';

initializeStorage();

function renderDashboardStats(){
    const products =  getProducts();
    const categories = getCategories();
    const lowStock = products.filter(product => product.quantity < 5);

    const totalProducts = products.length;
    const totalCategories = categories.length;
    const lowStockProducts = lowStock.length;
    const inventoryValue = products.reduce((total, product) => {
        return total + (product.price * product.quantity);
    }, 0);

    document.getElementById("total_products_card").textContent = totalProducts;
    document.getElementById("total_categories_card").textContent = totalCategories;
    document.getElementById("low_stock_card").textContent = lowStockProducts;
    document.getElementById("inventory_value_card").textContent = formatCurrency(inventoryValue);

}

renderDashboardStats();

